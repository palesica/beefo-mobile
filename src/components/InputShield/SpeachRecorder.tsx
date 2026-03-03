import { FC, useEffect, useState, PropsWithChildren, useRef } from "react";
import { View, TouchableOpacity, Animated } from "react-native";
import { Feather } from '@expo/vector-icons';
import { useSettings } from "hooks";
import { Audio } from 'expo-av';
import { config } from "const";
import { logger } from "utils";

interface SpeachRecorderProps {
  onStart?: () => void;
  onFinish?: () => void;
  onResult: (text: string) => void;
  onError?: (error: any) => void;
}

export const SpeachRecorder: FC<PropsWithChildren<SpeachRecorderProps>> = ({ onStart, onFinish, onResult, onError, children }) => {
  const { lang } = useSettings();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const animatedValues = useRef<Animated.Value[]>([]);

  useEffect(() => {
    animatedValues.current = Array.from({ length: 30 }, () => new Animated.Value(0));
  }, []);

  useEffect(() => {
    if (isRecording) {
      const animations = animatedValues.current.map((value) => {
        const delay = Math.random() * 1000; // случайная задержка в миллисекундах
        
        return Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.timing(value, {
              toValue: 1,
              duration: 500,
              useNativeDriver: false,
            }),
            Animated.timing(value, {
              toValue: 0,
              duration: 500,
              useNativeDriver: false,
            }),
          ])
        );
      });

      Animated.parallel(animations).start();
    } else {
      // Останавливаем все анимации
      animatedValues.current.forEach(value => value.stopAnimation());
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      
      if (!granted) return;

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const rec = new Audio.Recording();
      await rec.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      await rec.startAsync();
      setRecording(rec);
      setIsRecording(true);
      onStart?.();
    } catch (err) {
      logger.error('Ошибка при записи', err);
    }
  };

  const stopRecording = async () => {
    try {
      if (!recording) return;

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecording(null);
      setIsRecording(false);
      onFinish?.();

      if (uri) {
        await sendAudioToServer(uri);
      }
    } catch (err) {
      logger.error('Ошибка при остановке записи', err);
    }
  };

  const sendAudioToServer = async (uri: string) => {
    setLoading(true);
    
    try {
      const filename = uri.split('/').pop() || 'audio.wav';
  
      const formData = new FormData();
      
      formData.append('audio', {
        uri,
        name: filename,
        type: 'audio/wav',
      } as any);
  
      const response = await fetch(`${config.apiDomain}/speech`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });
  
      const result = await response.json();
      
      setTranscript(result.transcript);
      onResult(result.transcript);
    } catch (error) {
      logger.error('Ошибка при отправке аудио (fetch):', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex flex-row items-center gap-2">
      <View className="grow justify-start">
        {
          !isRecording ? children : (
            <View className="flex flex-row items-center justify-center h-6">
              <View className="flex flex-row items-center justify-center">
                {
                  Array.from({ length: 30 }).map((_, i) => {
                    const height = Math.floor(Math.random() * 12 + 2);
                    
                    return (
                      <Animated.View
                        key={i}
                        className="w-1 rounded-[2px] bg-gray-950 dark:bg-neutral-100 mx-px"
                        style={{
                          height: animatedValues.current[i]?.interpolate({
                            inputRange: [0, 1],
                            outputRange: [height * 0.3, height],
                          }) || height
                        }}
                      />
                    );
                  })
                }
              </View>
            </View>
          )
        }
      </View>
      {/* {
        isRecording ? (
          <TouchableOpacity onPress={stopRecording}>
            <Feather name="stop-circle" size={28} className="text-red-500 dark:text-red-700" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={startRecording} className="text-gray-950 dark:text-white text-2xl">
            <Feather name="mic" size={22} className="text-gray-950 dark:text-gray-400" />
          </TouchableOpacity>
        )
      } */}
    </View>
  );
};