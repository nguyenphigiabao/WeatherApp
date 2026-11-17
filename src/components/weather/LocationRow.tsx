import {
    Feather,
    Ionicons,
} from '@expo/vector-icons';
import React from 'react';
import { 
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import type { Location } from '@/types/location';
import { formatLocationDetail } from '@/utils/location';


type Props = {
    location: Location;
    isFavourite: boolean;
    onPress: () => void;
    onToggleFavourite: () => void;
};

export default function LocationRow({
    location,
    isFavourite,
    onPress,
    onToggleFavourite,
}: Props) {
    const detail = formatLocationDetail(location);

    return (
        <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.iconCircle}>
                <Feather  name="map-pin" size={16} color="white" />
            </View>
            <View style={styles.textColumn}>
                <Text style={styles.name} numberOfLines={1}>
                    {location.name}
                </Text>
                {detail ? (
                    <Text style={styles.name} numberOfLines={1}>
                        {detail}
                    </Text>    
                ) : null}
            </View>

            <TouchableOpacity
                onPress={onToggleFavourite}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            >
                <Ionicons
                    name={isFavourite ? 'heart' : 'heart-outline'}
                    size={22}
                    color={isFavourite ? '#FF6B81' : 'white'}
                />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.14)',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.18)',
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 10,
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.16)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textColumn: {
        flex: 1,
        marginHorizontal: 12,
    },
    name: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },
    detail: {
        color: 'rgba(255,255,255,0.75)',
        fontSize: 13,
        marginTop: 2,
    },
});