import { Tabs, Redirect } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, ActivityIndicator } from "react-native";
import { FontAwesome } from "@expo/vector-icons/";
import { useAuth } from "../../providers/auth-provider";

function TabBarIcon(props: {
    name: React.ComponentProps<typeof FontAwesome>["name"];
    color: string;
}) {
    return <FontAwesome size={24} {...props} style={{ color: "#1bc464" }} />;
}

const TabsLayout = () => {

    const { session, mounting } = useAuth();
    const insets = useSafeAreaInsets();


    if (mounting) return <ActivityIndicator />;


    if (!session) return <Redirect href="/auth" />;


    return (
        <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>

            <Tabs
                screenOptions={{
                    tabBarActiveTintColor: "#1bc464",
                    tabBarInactiveTintColor: "gray",
                    tabBarLabelStyle: { fontSize: 16 },
                    tabBarStyle: {
                        borderTopLeftRadius: 25,
                        borderTopRightRadius: 25,
                        height: 60,
                        padding: 10,
                        paddingBottom: 10,
                    },
                    headerShown: false,
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Shop",
                        tabBarIcon(props) {
                            return <TabBarIcon {...props} name="shopping-cart" />;
                        },
                    }}
                />
                <Tabs.Screen
                    name="orders"
                    options={{
                        title: "Orders",
                        tabBarIcon(props) {
                            return <TabBarIcon {...props} name="book" />;
                        },
                    }}
                />
            </Tabs>

        </SafeAreaView>
    );
};

export default TabsLayout;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
});
