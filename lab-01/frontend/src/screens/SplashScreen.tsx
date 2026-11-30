import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import Logo from '../../assets/logo.svg';
import { colors } from '../theme/colors';

export default function SplashScreen() {
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animation = Animated.timing(opacity, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: true,
        });

        animation.start();

        return () => animation.stop();
    }, [opacity]);

    return (
        <View style={styles.container}>
            <Animated.View style={{ opacity }}>
                <Logo width={260} height={100} />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
});