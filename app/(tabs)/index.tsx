import { Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";
import styles from "../AppStyles";
import userData from "../data.json";

export default function App() {
  return (
    <>
      <Stack.Screen options={{ title: "User List" }} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
      >
        <Text variant="titleLarge" style={styles.sectionTitle}>
          User List
        </Text>

        {userData.map((users, index) => (
          <View style={styles.container} key={index}>
            <Card style={styles.card} mode="elevated">
              <Card.Title
                title={users.name}
                titleStyle={styles.cardTitle}
                subtitle={users.email}
                subtitleStyle={styles.cardSubtitle}
                left={(props) => (
                  <Avatar.Image
                    {...props}
                    source={{ uri: users.photo_url }}
                    style={styles.avatar}
                  />
                )}
              />
              <Card.Actions>
                <Button mode="contained-tonal" compact>
                  View Profile
                </Button>
              </Card.Actions>
            </Card>
          </View>
        ))}
      </ScrollView>
    </>
  );
}
