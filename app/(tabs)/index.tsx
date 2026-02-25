import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Text, Button, Avatar, FAB } from 'react-native-paper';

const DATA = [
  { id: 1, name: 'Evan Luthfi', email: 'evan@gmail.com', phone: '08123456789' },
  { id: 2, name: 'Budi Santoso', email: 'budi@gmail.com', phone: '08234567891' },
  { id: 3, name: 'Citra Dewi', email: 'citra@gmail.com', phone: '08345678912' },
  { id: 4, name: 'Andi Wijaya', email: 'andi@gmail.com', phone: '08456789123' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        📱 Week 4 - React Native Paper
      </Text>

      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title
              title={item.name}
              subtitle={item.email}
              left={(props) => <Avatar.Icon {...props} icon="account" />}
            />
            <Card.Content>
              <Text variant="bodyMedium">Phone: {item.phone}</Text>
            </Card.Content>
            <Card.Actions>
              <Button mode="contained" onPress={() => console.log(item.name)}>
                Detail
              </Button>
            </Card.Actions>
          </Card>
        )}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => console.log('Tambah Data')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f6f8',
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});