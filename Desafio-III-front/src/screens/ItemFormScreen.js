import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { itemApi } from '../services/api';
import { CATEGORIES, VALIDATIONS, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../utils/constants';

export default function ItemFormScreen({ route, navigation }) {
  const { item: existingItem } = route.params || {};
  const isEditing = !!existingItem;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Outros',
    inStock: true,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingItem) {
      setFormData({
        name: existingItem.name,
        description: existingItem.description || '',
        price: existingItem.price.toString(),
        category: existingItem.category,
        inStock: existingItem.inStock,
      });
    }
  }, [existingItem]);

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert('Atenção', 'O nome é obrigatório');
      return false;
    }
    
    if (formData.name.length > VALIDATIONS.MAX_NAME_LENGTH) {
      Alert.alert('Atenção', `O nome não pode ter mais de ${VALIDATIONS.MAX_NAME_LENGTH} caracteres`);
      return false;
    }
    
    if (!formData.price || isNaN(parseFloat(formData.price))) {
      Alert.alert('Atenção', 'Preço inválido');
      return false;
    }
    
    const price = parseFloat(formData.price);
    if (price < VALIDATIONS.MIN_PRICE || price > VALIDATIONS.MAX_PRICE) {
      Alert.alert('Atenção', `O preço deve estar entre ${VALIDATIONS.MIN_PRICE} e ${VALIDATIONS.MAX_PRICE}`);
      return false;
    }
    
    if (formData.description.length > VALIDATIONS.MAX_DESCRIPTION_LENGTH) {
      Alert.alert('Atenção', `A descrição não pode ter mais de ${VALIDATIONS.MAX_DESCRIPTION_LENGTH} caracteres`);
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    const data = {
      ...formData,
      price: parseFloat(formData.price),
    };

    setLoading(true);
    try {
      if (isEditing) {
        await itemApi.update(existingItem._id, data);
        Alert.alert('Sucesso', SUCCESS_MESSAGES.UPDATED);
      } else {
        await itemApi.create(data);
        Alert.alert('Sucesso', SUCCESS_MESSAGES.CREATED);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', ERROR_MESSAGES.SERVER_ERROR);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Nome *</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Digite o nome do item"
            maxLength={VALIDATIONS.MAX_NAME_LENGTH}
          />
          <Text style={styles.charCount}>
            {formData.name.length}/{VALIDATIONS.MAX_NAME_LENGTH}
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            placeholder="Digite uma descrição"
            multiline
            numberOfLines={4}
            maxLength={VALIDATIONS.MAX_DESCRIPTION_LENGTH}
          />
          <Text style={styles.charCount}>
            {formData.description.length}/{VALIDATIONS.MAX_DESCRIPTION_LENGTH}
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Preço *</Text>
          <TextInput
            style={styles.input}
            value={formData.price}
            onChangeText={(text) => setFormData({ ...formData, price: text })}
            placeholder="0.00"
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Categoria</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
              style={styles.picker}
            >
              {CATEGORIES.map((category) => (
                <Picker.Item
                  key={category.value}
                  label={category.label}
                  value={category.value}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.switchField}>
          <Text style={styles.label}>Em estoque</Text>
          <Switch
            value={formData.inStock}
            onValueChange={(value) => setFormData({ ...formData, inStock: value })}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={formData.inStock ? '#007bff' : '#f4f3f4'}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Salvando...' : isEditing ? 'Atualizar' : 'Salvar'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  switchField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 5,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#6c757d',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});