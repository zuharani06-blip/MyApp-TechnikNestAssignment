import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ProfileImage from "../../assets/images/profile.jpg";

export default function App() {
  const [likes, setLikes] = useState(0);
  const [following, setFollowing] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <View style={styles.outerCircle}>
          <Image
            source={ProfileImage}
            style={styles.profileImage}
          />
        </View>

        <Text style={styles.title}>Technik Nest</Text>

        <Text style={styles.subtitle}>
          Software Company
        </Text>

        <View style={styles.buttonRow}>

          <TouchableOpacity
            style={styles.likeButton}
            onPress={() => setLikes(likes + 1)}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <AntDesign
               name="heart"
               size={20}
               color="red"
              />
              <Text
                style={[
                  styles.likeText,
                  { marginLeft: 8 },
                ]}
              >
                {likes}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.followButton}
            onPress={() => setFollowing(true)}
          >
            <Text style={styles.followText}>
              {following
                ? "Following"
                : "Follow"}
            </Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.footer}>
          SECP Registered Private Limited Company
        </Text>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b1b1b",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "90%",
    backgroundColor: "#2b2b2b",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "orange",
  },

  outerCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: "orange",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  profileImage: {
    width: 118,
    height: 118,
    borderRadius: 59,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#d0d0d0",
    fontSize: 18,
    marginTop: 5,
    marginBottom: 25,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 25,
  },

  likeButton: {
    backgroundColor: "orange",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderWidth: 2,
    borderColor: "white",
  },

  likeText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },

  followButton: {
    backgroundColor: "#555",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderWidth: 2,
    borderColor: "white",
  },

  followText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  footer: {
    color: "#d0d0d0",
    fontSize: 15,
    textAlign: "center",
    marginTop: 15,
  },
});