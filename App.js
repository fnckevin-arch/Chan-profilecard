
import React from "react";
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  Image,
  useColorScheme,
} from "react-native";

import { styles } from "./styles";

export default function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F4F6F9"
        barStyle={isDarkMode ? "light-content" : "dark-content"}
      />

      <View style={styles.card}>

        {/* Header */}
        <View style={styles.headerBackground} />

        {/* Profile Picture */}
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImageOuterRing}>
        <Image
         source={require("./assets/deez.png")}
          style={styles.profileImage}
        />
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>

          <Text style={styles.name}>
            Kevin Chan
          </Text>

          <Text style={styles.handle}>
            @kevinc
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              Mobile Programming Student
            </Text>
          </View>

          <Text style={styles.subtitle}>
            System Engineer | Programmer {"\n"}
              
          </Text>

          <View style={styles.divider} />

          {/* Contact Information */}

          <View style={styles.infoList}>

         

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>{"</>"}</Text>
                <Text style={styles.infoLabel}>GitHub</Text>
              </View>

              <Text style={styles.infoValue}>
                @fnckevin
              </Text>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>✉️</Text>
                <Text style={styles.infoLabel}>Email</Text>
              </View>

              <Text style={styles.infoValue}>
                fnckev@gmail.com
              </Text>
            </View>

          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}