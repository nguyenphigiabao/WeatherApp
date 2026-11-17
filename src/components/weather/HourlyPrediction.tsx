import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList
} from 'react-native';
import WeatherIcon from './WeatherIcon';

function HourCard({ item }: { item: any}) {
    return (
        <View style={styles.card}>
            <View style={styles.iconCircle}>
                <WeatherIcon
                    condition={item.condition}
                    size={20}
                />
            </View>
            <Text style={styles.time}>
                {item.time}
            </Text>
            <Text style={styles.temp}>
                {item.temp}°
            </Text>
        </View>
    );
}

export default function HourlyForecast({ hourly }: {hourly: any}) {
    return (
        <View>
            <Text style={styles.title}>
                Hourly Forecast
            </Text>
            <FlatList
                data={hourly}
                keyExtractor={(item) => item.time}
                renderItem={({ item }) => (
                    <HourCard item={item} />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.list}
            />
        </View>
    )
}

const styles=StyleSheet.create({
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#12131A',
    },
    list: {
        paddingTop: 18,
    },
    card: {
        alignItems: 'center',
        marginRight: 22,
    },
    iconCircle: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: '#F1F2F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    time: {
        fontSize: 12,
        color: '#8A8D9A',
        marginTop: 10,
    },
    temp: {
        fontSize: 17,
        fontWeight: '700',
        color: '#12131A',
        marginTop: 4,
    },
})