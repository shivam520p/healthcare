import React from "react";
import {
    Image,
    StyleSheet,
    Text,
    View,
    FlatList,
} from "react-native";
import { StarIcon } from "../../assets/icons";
import { ReminderCards } from "../../types";
import { rfs, rh, rw } from "../../utils";
import { fonts } from "../../config";

interface PharmaCardsProps {
    data: ReminderCards[];
}

const PharmaCards: React.FC<PharmaCardsProps> = ({ data }) => {
    const renderItem = ({ item }: { item: ReminderCards }) => (
        <View style={styles.card}>
            <Image
                source={item.image as any}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.body}>
                <Text numberOfLines={1} style={styles.cardTitle}>
                    {item.title}
                </Text>
                <Text style={styles.distance}>
                    {item.distance} Away
                </Text>
                <View style={styles.ratingRow}>
                    <StarIcon />
                    <Text style={styles.ratingText}>
                        {item.rating}
                    </Text>
                    <Text style={styles.reviewText}>
                        ({item.review} review)
                    </Text>
                </View>
            </View>
        </View>
    );

    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    card: {
        width: rw(55),
        borderRadius: 18,
        backgroundColor: "#fff",
        marginRight: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: rh(16),
    },
    body: {
        padding: 12,
        gap: 6,
    },
    cardTitle: {
        fontSize: rfs(2.4),
        fontFamily: fonts.medium,
        color: "#000",
    },
    distance: {
        fontSize: rfs(1.9),
        fontFamily: fonts.regular,
        color: "#6B7280",
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    ratingText: {
        fontSize: rfs(1.9),
        fontFamily: fonts.medium,
        color: "#000",
    },
    reviewText: {
        fontSize: rfs(1.8),
        fontFamily: fonts.regular,
        color: "#6B7280",
        marginLeft: 2,
    },
});

export default PharmaCards;
