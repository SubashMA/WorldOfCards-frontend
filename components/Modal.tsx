import { Button, Modal as RNModal, Text, View } from 'react-native';

interface ModalProps {
  visible: boolean;
  title: string;
  onClose: () => void;
}

export default function Modal({ visible, title, onClose }: ModalProps) {
  return (
    <RNModal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View style={{ backgroundColor: 'white', padding: 20 }}>
          <Text>{title}</Text>
          <Button title="Restart" onPress={onClose} />
        </View>
      </View>
    </RNModal>
  );
}