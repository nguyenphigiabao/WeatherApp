import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type InfoItemProps = {
  icon: React.ComponentProps<typeof Feather>["name"];
  iconColor: string;
  value: string | number;
  label: string;
};

type Props = {
  rainChanceTime: string;
  rainChanceLabel: string;
  windSpeed: string | number;
  windUnit: string;
  windLabel: string;
  uvIndex: string | number;
  uvLabel: string;
};

function InfoItem({ icon, iconColor, value, label }: InfoItemProps) {
  return (
    <View style={styles.item}>
      <View style={styles.itemHeader}>
        <Feather name={icon} size={18} color={iconColor} />
        <Text style={styles.itemValue} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
      </View>
      <Text style={styles.itemLabel}>{label}</Text>
    </View>
  );
}

export default function InfoRow({
  rainChanceTime,
  rainChanceLabel,
  windSpeed,
  windUnit,
  windLabel,
  uvIndex,
  uvLabel,
}: Props) {
  return (
    <View style={styles.card}>
      <InfoItem
        icon="cloud-rain"
        iconColor="#8FB3FF"
        value={rainChanceTime}
        label={rainChanceLabel}
      />
      <View style={styles.divider} />
      <InfoItem
        icon="wind"
        iconColor="#FFFFFF"
        value={`${windSpeed} ${windUnit}`}
        label={windLabel}
      />
      <View style={styles.divider} />
      <InfoItem
        icon="sun"
        iconColor="#FFD54F"
        value={`UV ${uvIndex}`}
        label={uvLabel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginTop: 24,
  },
  item: {
    flex: 1,
    minWidth: 0,
    alignItems: "flex-start",
  },
  itemHeader: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 0,
    maxWidth: "100%",
  },
  itemValue: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    marginLeft: 6,
    flexShrink: 1,
  },
  itemLabel: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    marginTop: 6,
    lineHeight: 19,
  },
  divider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 8,
  },
});
