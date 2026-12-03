import React, { useState } from 'react';
import { ActivityIndicator, View, StyleSheet, Image, TextInput, TouchableOpacity, useWindowDimensions, Text } from 'react-native';

import demoImage from './demoImage';
import appConfig from './app.json';
const apiUrl = appConfig.expo.extra?.apiUrl;
const demoMode = !apiUrl;

export default function App() {
  const [url, setUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const { width, height } = useWindowDimensions();
  const size = Math.min(width - 40, height * 0.5, 400);
  const imageSize = { width: size, height: size };
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const handleCreate = () => {
    if (!inputValue.trim()) return;
    setError("");
    setLoading(true)
    setUrl(null)
    if (demoMode) {
      setTimeout(() => { setUrl(demoImage); setLoading(false); }, 350);
      return;
    }
    fetch(apiUrl.replace(/\/$/, "") + "/create-image", {
      method: "post",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ inputValue })
    })
      .then(res => { if (!res.ok) throw new Error('Request failed'); return res.json(); })
      .then(res => {
        setUrl(res[0])
      })
      .catch(error => {
        setUrl(null);
        setError('Görsel oluşturulamadı. Tekrar deneyin.');
      })
      .finally(() => {
        setLoading(false)
      });
  }
  return (
    <View style={styles.container}>
      {demoMode && <Text style={{textAlign: "center", color: "#555", marginBottom: 12}}>Demo — sabit örnek görsel, canlı AI üretimi yok.</Text>}
      {!!error && <Text>{error}</Text>}
      <View style={[styles.imageContainer, imageSize]}>
        {loading && (
          <ActivityIndicator size="large" color={"#336699"} />
        )}
        {url && (
          <Image source={{ uri: url }} style={styles.image} />
        )}
      </View>
      <TextInput
        style={styles.input}
        onChangeText={setInputValue}
        value={inputValue}
        placeholder="Oluşturmak istediğini yaz!" 
      />
      <TouchableOpacity disabled={loading || !inputValue.trim()} style={[styles.button, loading && { opacity: .5 }]} onPress={() => handleCreate()}>
        <Text style={styles.buttonText}>Oluştur</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 20,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  imageContainer: {
    aspectRatio: 1,
    width: "100%",
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 20,
    marginBottom: 30
  },
  input: {
    width: '80%',
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    marginVertical: 10,
    paddingHorizontal: 10,
    borderRadius:5,
    marginBottom:20
  },
  button: {
    backgroundColor: "#336699",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center"
  }
});
