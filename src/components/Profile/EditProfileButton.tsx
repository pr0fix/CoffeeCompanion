import React, { useLayoutEffect } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { NavigationProp } from "@react-navigation/native";
import type { ProfileStackParamList } from "../../types/navigation";

export type EditProfileButtonProps = {
  navigation: NavigationProp<ProfileStackParamList>;
};

const EditProfileButton = ({ navigation }: EditProfileButtonProps) => {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable style={styles.editButton} onPress={() => navigation.navigate("EditProfile")}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </Pressable>
      ),
    });
  }, [navigation]);
  return null;
};

const styles = StyleSheet.create({
  editButton: {
    padding: 10,
    marginRight: 5,
    backgroundColor: "#A87544",
    borderRadius: 8,
    alignItems: "center",
  },
  editButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default EditProfileButton;
