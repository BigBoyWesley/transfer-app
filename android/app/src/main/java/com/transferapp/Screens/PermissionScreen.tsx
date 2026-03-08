
import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import { Camera } from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';

export default function PermissionScreen() {
  const [cameraPermission, setCameraPermission] = useState<'authorized' | 'denied' | 'not-determined'>('not-determined');
  const navigation = useNavigation();

  useEffect(() => {
    Camera.requestCameraPermission().then(setCameraPermission);
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Permissions</Text>
      <Text>Camera: {cameraPermission}</Text>
      <Button title="Continue" onPress={() => navigation.navigate('SelfieCapture' as never)} />
    </View>
  );
}
