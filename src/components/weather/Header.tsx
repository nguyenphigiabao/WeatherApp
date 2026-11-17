
import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
    location: string;
    canFavourite: boolean;
    isFavourite: boolean;
    locating: boolean;
    onToggleFavourite: () => void;
    onLocatePress: () => void;
    onSearchPress: () => void;
};

const HIT_SLOP = {
    top: 10,
    bottom: 10,
    left: 8,
    right: 8,
};

export default function Header({
    location,
    canFavourite,
    isFavourite,
    locating,
    onToggleFavourite,
    onLocatePress,
    onSearchPress,
}: Props) {
    return (
        <View style={styles.row}>

            {/* Location */}
            <View style={styles.locationRow}>
                <Feather
                    name="map-pin"
                    size={16}
                    color="white"
                />

                <Text
                    style={styles.locationText}
                    numberOfLines={1}
                >
                    {location}
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actions}>

                {/* Favorite */}
                {canFavourite ? (
                    <TouchableOpacity
                        onPress={onToggleFavourite}
                        hitSlop={HIT_SLOP}
                        accessibilityLabel={
                            isFavourite
                                ? 'Remove from favourites'
                                : 'Add to favourites'
                        }
                    >
                        <Ionicons
                            name={
                                isFavourite
                                    ? 'heart'
                                    : 'heart-outline'
                            }
                            size={22}
                            color={
                                isFavourite
                                    ? '#FF6B81'
                                    : 'white'
                            }
                        />
                    </TouchableOpacity>
                ) : null}

                {/* GPS */}
                <TouchableOpacity
                    onPress={onLocatePress}
                    hitSlop={HIT_SLOP}
                    disabled={locating}
                    style={styles.actionSpacing}
                    accessibilityLabel="Use current location"
                >
                    {locating ? (
                        <ActivityIndicator
                            size="small"
                            color="white"
                        />
                    ) : (
                        <Feather
                            name="crosshair"
                            size={22}
                            color="white"
                        />
                    )}
                </TouchableOpacity>

                {/* Search */}
                <TouchableOpacity
                    onPress={onSearchPress}
                    hitSlop={HIT_SLOP}
                    style={styles.actionSpacing}
                    accessibilityLabel="Search location"
                >
                    <Feather
                        name="search"
                        size={22}
                        color="white"
                    />
                </TouchableOpacity>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    locationRow: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 14,
    },

    locationText: {
        flexShrink: 1,
        color: 'white',
        fontSize: 24,
        fontWeight: '700',
        marginLeft: 8,
    },

    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    actionSpacing: {
        marginLeft: 18,
    },
});
