import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from 'react-native';

import WeatherIcon from './WeatherIcon';
function DayCard ({ item }: { item: any }) {
    return (
        <View style={styles.card}>
            <Text style={styles.day}>{item.day}</Text>
            <View style={styles.iconCircle}>
                <WeatherIcon
                    condition={item.icon}
                    size={20}
                />
            </View>
            <Text style={styles.condition}>{item.condition}</Text>
            <Text style={styles.temp}>↑ {item.high}°  ↓ {item.low}°</Text>
        </View>
    );
}


export default function DailyForecast({ daily }: { daily: any }) {
    return (
        <View>
            <Text style={styles.title}>7-Day Forecast</Text>
            <FlatList
                data={daily}
                keyExtractor={(item) => item.day}
                renderItem={({ item }) => (
                    <DayCard item={item} />
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#12131A',
        marginTop: 26,
        marginBottom: 14,
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F8FA',
        borderRadius: 18,
        padding: 14,
        marginBottom: 10,
    },

    day: {
        width: 82,
        fontSize: 14,
        fontWeight: '700',
        color: '#12131A',
    },

    iconCircle: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#EDEFF4',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    condition: {
        flex: 1,
        fontSize: 13,
        color: '#8A8D9A',
    },

    temp: {
        fontSize: 13,
        color: '#4A4D59',
    },
});