import React, { useCallback, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, TouchableWithoutFeedback } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  runOnJS,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT + 50;

interface BottomSheetProps {
  children: React.ReactNode;
  isVisible: boolean;
  onClose: () => void;
  snapPoints?: number[];
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  children,
  isVisible,
  onClose,
  snapPoints = [0.5, 0.8], // 50% и 80% от высоты экрана
}) => {
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const context = useSharedValue({ y: 0 });
  const isActive = useSharedValue(false);

  const snapTo = useCallback((index: number) => {
    'worklet';
    const snapPoint = snapPoints[index] || 0.5;
    const targetY = -SCREEN_HEIGHT * snapPoint;
    translateY.value = withSpring(targetY, {
      damping: 50,
      stiffness: 300,
    });
  }, [snapPoints]);

  const closeSheet = useCallback(() => {
    'worklet';
    translateY.value = withTiming(SCREEN_HEIGHT, {
      duration: 300,
    }, () => {
      runOnJS(onClose)();
    });
  }, [onClose]);

  useEffect(() => {
    if (isVisible) {
      translateY.value = withSpring(-SCREEN_HEIGHT * snapPoints[0], {
        damping: 50,
        stiffness: 300,
      });
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, {
        duration: 300,
      });
    }
  }, [isVisible, snapPoints]);

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: (_, ctx) => {
      context.value = { y: translateY.value };
      isActive.value = true;
    },
    onActive: (event, ctx) => {
      translateY.value = event.translationY + context.value.y;
      translateY.value = Math.max(translateY.value, MAX_TRANSLATE_Y);
    },
    onEnd: (event) => {
      isActive.value = false;
      const shouldClose = event.translationY > 100 || event.velocityY > 500;
      
      if (shouldClose) {
        closeSheet();
      } else {
        // Snap to nearest snap point
        const currentSnapPoint = -translateY.value / SCREEN_HEIGHT;
        const nearestIndex = snapPoints.reduce((prev, curr, index) => {
          return Math.abs(curr - currentSnapPoint) < Math.abs(snapPoints[prev] - currentSnapPoint) ? index : prev;
        }, 0);
        snapTo(nearestIndex);
      }
    },
  });

  const rBottomSheetStyle = useAnimatedStyle(() => {
    const borderRadius = interpolate(
      translateY.value,
      [MAX_TRANSLATE_Y + 50, MAX_TRANSLATE_Y],
      [25, 5],
      Extrapolate.CLAMP
    );

    return {
      borderRadius,
      transform: [{ translateY: translateY.value }],
    };
  });

  const rBackdropStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [MAX_TRANSLATE_Y, 0],
      [0.5, 0],
      Extrapolate.CLAMP
    );

    return {
      opacity,
    };
  });

  if (!isVisible) return null;

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.backdrop, rBackdropStyle]} />
      </TouchableWithoutFeedback>
      
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={[styles.bottomSheetContainer, rBottomSheetStyle]}>
          <View style={styles.indicator} />
          {children}
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheetContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'white',
    height: SCREEN_HEIGHT,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
  },
  indicator: {
    width: 40,
    height: 4,
    backgroundColor: '#DEDEDE',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
});