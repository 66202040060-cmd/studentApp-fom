import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';

const studentData = [
  { id: '1', name: 'ชานนท์ ปฏิพิมพาคม', code: '66202040001' },
  { id: '2', name: 'สมชาย สายลม', code: '66202040002' },
  { id: '3', name: 'สมหญิง จริงใจ', code: '66202040003' },
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Student List App</Text>
      </View>
      <FlatList
        data={studentData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.code}>ID: {item.code}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  header: { padding: 20, backgroundColor: '#4A90E2', alignItems: 'center' },
  headerText: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
  },
  name: { fontSize: 18, fontWeight: '600' },
  code: { fontSize: 14, color: '#666', marginTop: 5 },
});
