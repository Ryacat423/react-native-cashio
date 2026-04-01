import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'
const SignIn = () => {
  return (
    <View>
      <Text>Signin</Text>
      <Link href='/(auth)/sign-up' className='mt-4 bg-accent text-white p-3'>Create an account</Link>
    </View>
  )
}

export default SignIn