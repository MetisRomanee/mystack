import { Ionicons } from '@expo/vector-icons'; // เพิ่มไอคอนเพื่อความสวยงาม
import { Link } from "expo-router";
import { Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* ส่วน Profile Header */}
        <View style={styles.profileHeader}>
          <Image 
            source={require('./img/rick.jpg')} // แก้ไขพาธรูปภาพเป็น ./
            style={styles.profileImage} 
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.greetingText}>Hello, World!</Text>
            <Text style={styles.nameText}>Rick Sanchez</Text>
          </View>
        </View>
        
        {/* ส่วน Description Box */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}> 
            I am Rick Sanchez, a mad scientist from the animated television show "Rick and Morty." I am known for my intelligence, inventiveness, and reckless behavior. I often go on interdimensional adventures with my grandson Morty, and I have a complicated relationship with my family.
          </Text>
        </View>
        
        {/* ส่วน Action Links (ปุ่มที่คลิกได้) */}
        <View style={styles.actionsContainer}>
          
          <Link href="/contact" asChild>
            <TouchableOpacity style={styles.actionLink}>
              <View style={[styles.actionIconContainer, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="mail" size={24} color="#07F" />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitleText}>Contact</Text>
                <Text style={styles.actionDetailText}>Send me a message</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </Link>
          
          <Link href="/education" asChild>
            <TouchableOpacity style={styles.actionLink}>
              <View style={[styles.actionIconContainer, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="school" size={24} color="#388E3C" />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitleText}>Education</Text>
                <Text style={styles.actionDetailText}>View academic background</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </Link>
          
        </View>
        
        {/* ส่วน Footer / Copyright */}
        <View style={styles.copyrightContainer}>
          <Text style={styles.copyrightText}>Copyright 2026 By Metis</Text>
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 40,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  profileImage: {
    width: 90, 
    height: 90, 
    borderRadius: 45, // ทำเป็นวงกลม
    marginRight: 20,
    borderWidth: 2,
    borderColor: '#07F', // สีฟ้าจาก layout
  },
  headerTextContainer: {
    flex: 1,
  },
  greetingText: {
    fontSize: 16,
    color: '#4F5E6F',
    fontStyle: "italic",
    marginBottom: 4,
  },
  nameText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111',
  },
  descriptionContainer: {
    marginBottom: 32,
    backgroundColor: '#F0F8FF', // สีฟ้าอ่อนมาก
    padding: 20,
    borderRadius: 16,
    elevation: 1, // Shadow for Android
    shadowOffset: { width: 0, height: 1 }, // Shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  actionsContainer: {
    marginBottom: 40,
  },
  actionLink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2, // Shadow for Android
    shadowOffset: { width: 0, height: 1 }, // Shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitleText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },
  actionDetailText: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  copyrightContainer: {
    alignItems: 'center',
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 24,
  },
  copyrightText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});