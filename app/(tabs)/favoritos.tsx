import {
  View,
  Text,
  ScrollView,
  Image,
  useColorScheme,
  Pressable
} from 'react-native';
import { useState } from 'react';
import { Colors } from '../../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../../components/styles/favoritosStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FavoriteProduct {
  id: number;
  name: string;
  image: any;
  description: string;
  price: string;
}

export default function Favoritos() {
  const colorScheme = useColorScheme();
  const themeApp = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [productos, setProductos] = useState<FavoriteProduct[]>([
    {
      id: 1,
      name: 'Power Ade',
      image: require('../../assets/images/powerr.png'),
      description: 'Bebida energética',
      price: '32$',
    },
    {
      id: 2,
      name: 'Power Ade',
      image: require('../../assets/images/powerr.png'),
      description: 'Bebida energética',
      price: '32$',
    },
    {
      id: 3,
      name: 'Power Ade',
      image: require('../../assets/images/powerr.png'),
      description: 'Bebida energética',
      price: '46$',
    },
  ]);

  const eliminarFavorito = (id: number) => {
    setProductos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeApp.background }}>
      <ScrollView style={{ flex: 1, backgroundColor: themeApp.background }}>

        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={[styles.headerTitle, { color: themeApp.text }]}>Favoritos</Text>
        </View>

        {productos.length === 0 ? (
          <View style={styles.emptyCart}>
            <Text style={[styles.emptyText, { color: themeApp.text }]}>
              No hay productos favoritos
            </Text>
          </View>
        ) : (
          productos.map((productoFavorito) => (
            <View
              key={productoFavorito.id}
              style={[styles.viewCard, { backgroundColor: themeApp.background }]}
            >
              <View style={styles.ImageContainer}>
                <Image source={productoFavorito.image} style={styles.imageProducto} />
              </View>

              <View style={styles.infoContainer}>
                <Text style={[styles.productFlavor, { color: themeApp.textSecondary }]}>
                  Mora Azul
                </Text>
                <Text style={[styles.productName, { color: themeApp.text }]}>
                  {productoFavorito.name}
                </Text>
                <Text style={[styles.productDescription, { color: themeApp.textSecondary }]}>
                  {productoFavorito.description}
                </Text>
                <Text style={styles.productPrice}>{productoFavorito.price}</Text>
              </View>

              {/* Botón cerrar */}
              <Pressable
                style={styles.closeButton}
                onPress={() => eliminarFavorito(productoFavorito.id)}
              >
                <MaterialCommunityIcons name="close" size={20} color="#999" />
              </Pressable>

              {/* Botón carrito */}
              <Pressable
                style={styles.cartButton}
                onPress={() => console.log('Agregar al carrito')}
              >
                <MaterialCommunityIcons name="cart" size={20} color="#fff" />
              </Pressable>
            </View>
          ))
        )}

      </ScrollView>
    </SafeAreaView>
  );
}