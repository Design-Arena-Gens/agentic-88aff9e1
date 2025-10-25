import React, { useEffect, useState } from 'react';
import { Text, View, Button, FlatList, TouchableOpacity } from 'react-native';

// Minimal RN stub to mirror web products
export default function App() {
  const [products, setProducts] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://agentic-88aff9e1.vercel.app/api/products').then(r=>r.json()).then(setProducts).catch(()=>{});
  }, []);

  const total = items.reduce((s,i)=> s + i.price, 0);

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12 }}>Agentic POS (Mobile)</Text>
      <FlatList
        data={products}
        keyExtractor={(item)=> item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 12, margin: 4 }} onPress={() => setItems((prev)=> [...prev, { name: item.name, price: item.price }])}>
            <Text style={{ fontWeight: '600' }}>{item.name}</Text>
            <Text>₹{(item.price/100).toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={{ marginTop: 12 }}>
        <Text>Total: ₹{(total/100).toFixed(2)}</Text>
        <Button title="Checkout (stub)" onPress={()=> setItems([])} />
      </View>
    </View>
  );
}
