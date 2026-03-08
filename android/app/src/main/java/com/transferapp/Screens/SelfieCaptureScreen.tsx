
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function SelfieCaptureScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Selfie Capture Screen</Text>
      {/* Integrate SDK selfie capture here */}
      <Button title="Capture Selfie" onPress={() => {}} />
    </View>
  );
}
