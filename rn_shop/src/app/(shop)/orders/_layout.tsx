import {Stack} from "expo-router";
import { useOrderUpdateSubscription } from '../../../api/subscriptions';


export default function OrdersLayout(){
    useOrderUpdateSubscription();
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{headerShown: false}}/>
            <Stack.Screen
                name="[slug]"
                options={{headerShown: false}}/>

        </Stack>
    )
}