
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DocumentCaptureScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Document Capture Screen</Text>
      {/* Integrate SDK document capture here */}
      <Button title="Capture Document" onPress={() => {}} />
    </View>
  );
}
