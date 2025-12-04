import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailsScreen({ route, navigation }) {
  const [quantity, setQuantity] = useState(1);
  const [inCart, setInCart] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const params = route.params || {};
  const { id = 'N/A', title = 'Produit', description = '', icon = 'cube', color = '#007AFF' } = params;

  const price = 29.99 + (id * 10);
  const discount = 20;
  const originalPrice = price / (1 - discount / 100);

  const handleAddToCart = () => {
    setInCart(true);
    setTimeout(() => setInCart(false), 2000);
  };

  const handleShare = () => {
    Share.share({
      message: `Découvrez ${title} sur MonApp! Prix: ${price.toFixed(2)}€`,
      title: 'Partager ce produit',
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={[styles.detailsHeader, { backgroundColor: color }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={[styles.detailsIconCircle, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
          <Ionicons name={icon} size={48} color="#fff" />
        </View>
        <TouchableOpacity
          style={styles.favoriteIconBtn}
          onPress={() => setIsFavorite(!isFavorite)}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={28}
            color={isFavorite ? '#FF6B6B' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Titre et Rating */}
        <View style={styles.titleSection}>
          <Text style={styles.detailsTitle}>{title}</Text>
          <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
            <Ionicons name="share-social" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.ratingContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Ionicons key={star} name="star" size={18} color="#FFD93D" />
          ))}
          <Text style={styles.ratingText}>(127 avis)</Text>
        </View>

        {/* Prix avec Réduction */}
        <View style={styles.priceSection}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{price.toFixed(2)} €</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{discount}%</Text>
            </View>
          </View>
          <Text style={styles.originalPrice}>Prix original: {originalPrice.toFixed(2)} €</Text>
          <Text style={styles.savedText}>Vous économisez: {(originalPrice - price).toFixed(2)} €</Text>
        </View>

        {/* Disponibilité et Livraison */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>En stock</Text>
              <Text style={styles.infoSubtitle}>23 articles disponibles</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="car" size={20} color="#4ECDC4" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Livraison rapide</Text>
              <Text style={styles.infoSubtitle}>24-48h gratuite</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="shield-checkmark" size={20} color="#FF6B6B" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Garantie 2 ans</Text>
              <Text style={styles.infoSubtitle}>Protection complète</Text>
            </View>
          </View>
        </View>

        {/* Description détaillée */}
        <Text style={styles.sectionTitle}>Description Complète</Text>
        <Text style={styles.descriptionText}>
          {description || 'Produit premium de haute qualité conçu avec les meilleurs matériaux disponibles sur le marché. Testé et approuvé par notre équipe d\'experts. Bénéficiez d\'une garantie complète de 2 ans et d\'une livraison gratuite.'}
        </Text>

        {/* Caractéristiques détaillées */}
        <Text style={styles.sectionTitle}>Caractéristiques Principales</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Ionicons name="leaf" size={24} color="#6BCB77" />
            <Text style={styles.featureLabel}>100% Écologique</Text>
          </View>
          <View style={styles.featureCard}>
            <Ionicons name="star" size={24} color="#FFD93D" />
            <Text style={styles.featureLabel}>Premium</Text>
          </View>
          <View style={styles.featureCard}>
            <Ionicons name="hammer" size={24} color="#FF6B6B" />
            <Text style={styles.featureLabel}>Durable</Text>
          </View>
          <View style={styles.featureCard}>
            <Ionicons name="globe" size={24} color="#4ECDC4" />
            <Text style={styles.featureLabel}>Mondial</Text>
          </View>
        </View>

        {/* Liste détaillée */}
        <Text style={styles.sectionTitle}>Avantages & Bénéfices</Text>
        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Matériaux premium sélectionnés</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Conception ergonomique avancée</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Livraison gratuite 24-48h</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Service client 24/7 disponible</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Satisfaction garantie 100%</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#6BCB77" />
            <Text style={styles.benefitText}>Retours gratuits 30 jours</Text>
          </View>
        </View>

        {/* Avis clients */}
        <Text style={styles.sectionTitle}>Avis Clients</Text>
        <View style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewAvatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View style={styles.reviewInfo}>
              <Text style={styles.reviewName}>Jean Dupont</Text>
              <View style={styles.reviewStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Ionicons key={star} name="star" size={14} color="#FFD93D" />
                ))}
              </View>
            </View>
          </View>
          <Text style={styles.reviewText}>Excellent produit! Qualité exceptionnelle et livraison rapide. Je recommande vivement!</Text>
          <Text style={styles.reviewDate}>Il y a 2 jours</Text>
        </View>

        {/* Quantité */}
        <Text style={styles.sectionTitle}>Sélectionner la Quantité</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => quantity > 1 && setQuantity(quantity - 1)}
          >
            <Ionicons name="remove" size={20} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Ionicons name="add" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Récapitulatif */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sous-total:</Text>
            <Text style={styles.summaryValue}>{(price * quantity).toFixed(2)} €</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Livraison:</Text>
            <Text style={styles.summaryValueGreen}>Gratuite</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabelBold}>Total:</Text>
            <Text style={styles.summaryValueBold}>{(price * quantity).toFixed(2)} €</Text>
          </View>
        </View>

        {/* Boutons d'action */}
        <TouchableOpacity
          style={[styles.addBtn, inCart && styles.addBtnSuccess]}
          onPress={handleAddToCart}
        >
          <Ionicons
            name={inCart ? 'checkmark' : 'cart'}
            size={20}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.addBtnText}>
            {inCart ? 'Ajouté au panier !' : 'Ajouter au panier'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyBtn}>
          <Ionicons name="flash" size={20} color="#fff" />
          <Text style={styles.buyBtnText}>Acheter maintenant</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactBtn}>
          <Ionicons name="call" size={20} color="#007AFF" />
          <Text style={styles.contactBtnText}>Contacter le support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  detailsHeader: {
    paddingTop: 16,
    paddingBottom: 32,
    alignItems: 'center',
    elevation: 4,
    position: 'relative',
  },
  backBtn: {
    alignSelf: 'flex-start',
    padding: 12,
    marginLeft: 8,
  },
  favoriteIconBtn: {
    position: 'absolute',
    top: 12,
    right: 16,
    padding: 8,
  },
  detailsIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  shareBtn: {
    padding: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingText: {
    marginLeft: 8,
    color: '#666',
    fontSize: 14,
  },
  priceSection: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginRight: 12,
  },
  discountBadge: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  discountText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
    marginBottom: 4,
  },
  savedText: {
    fontSize: 13,
    color: '#6BCB77',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconBox: {
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 1,
  },
  featureLabel: {
    fontSize: 12,
    color: '#333',
    marginTop: 8,
    fontWeight: '600',
    textAlign: 'center',
  },
  benefitsList: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    elevation: 1,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  benefitText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    elevation: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  reviewInfo: {
    flex: 1,
  },
  reviewName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewStars: {
    flexDirection: 'row',
    marginTop: 4,
  },
  reviewText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  reviewDate: {
    fontSize: 11,
    color: '#999',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    elevation: 1,
  },
  quantityBtn: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 8,
    marginHorizontal: 8,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 40,
    textAlign: 'center',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginVertical: 16,
    elevation: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryLabelBold: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  summaryValueGreen: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6BCB77',
  },
  summaryValueBold: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 8,
  },
  addBtn: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },
  addBtnSuccess: {
    backgroundColor: '#6BCB77',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buyBtn: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },
  buyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  contactBtn: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginBottom: 20,
  },
  contactBtnText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});