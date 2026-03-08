
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function LivenessCheckScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Liveness Check Screen</Text>
      {/* Integrate SDK liveness detection here */}
      <Button title="Start Liveness Check" onPress={() => {}} />
    </View>
  );
}
