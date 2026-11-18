import { Feather, Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  location: string;
  color?: string;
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
  color = "white",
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
        <Feather name="map-pin" size={16} color={color} />

        <Text style={[styles.locationText, { color }]} numberOfLines={1}>
          {location}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        {/* Favorite */}
        {canFavourite ? (
          <TouchableOpacity
            style={styles.action}
            accessibilityRole="button"
            accessibilityState={{ selected: isFavourite }}
            onPress={onToggleFavourite}
            hitSlop={HIT_SLOP}
            accessibilityLabel={
              isFavourite ? "Remove from favourites" : "Add to favourites"
            }
          >
            <Ionicons
              name={isFavourite ? "heart" : "heart-outline"}
              size={22}
              color={isFavourite ? "#FF6B81" : color}
            />
          </TouchableOpacity>
        ) : null}

        {/* GPS */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={{ disabled: locating, busy: locating }}
          onPress={onLocatePress}
          hitSlop={HIT_SLOP}
          disabled={locating}
          style={styles.action}
          accessibilityLabel="Use current location"
        >
          {locating ? (
            <ActivityIndicator size="small" color={color} />
          ) : (
            <Feather name="crosshair" size={22} color={color} />
          )}
        </TouchableOpacity>

        {/* Search */}
        <TouchableOpacity
          accessibilityRole="button"
          onPress={onSearchPress}
          hitSlop={HIT_SLOP}
          style={styles.action}
          accessibilityLabel="Search location"
        >
          <Feather name="search" size={22} color={color} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  locationRow: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 6,
  },

  locationText: {
    flexShrink: 1,
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },

  actions: {
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
  },

  action: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
});
