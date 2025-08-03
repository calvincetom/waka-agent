import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Bars3Icon } from 'react-native-heroicons/solid';

interface UserProfileHeaderProps {
  name?: string;
  date?: string;
}

const UserProfileHeader: React.FC<UserProfileHeaderProps> = ({
  name = "Patrick",
  date = "29 July, 2025",
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.userInfo}>
        <Image
          source={require('@/assets/images/avatar.png')}
          style={styles.avatar}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Hi {name}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      <View>
        {/* implement drawer */}
        <TouchableOpacity>
          <Bars3Icon color={"white"} size={32} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: "#ffffff"
  },
  textContainer: {
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: '#a0a0a0',
  },
});

export default UserProfileHeader;