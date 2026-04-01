import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

const SubsciptionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View>
            <Text>Subsciption Details: {id}</Text>
            <Link href="/(tabs)/subscriptions">Go back</Link>
        </View>
    )
}

export default SubsciptionDetails