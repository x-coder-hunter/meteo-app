import Picture from "@/components/builders/Picture";
import { useTheme } from "@/utils/theme/useTheme";
import { Tabs } from "expo-router";

export default function BottomTabs() {
    const { theme, colors } = useTheme();

    return (
        <Tabs screenOptions={{ tabBarStyle: { backgroundColor: theme === "dark" ? colors.background : colors.background, elevation: 0, height: 65, shadowColor: "transparent", borderWidth: 0, borderColor: "transparent", paddingTop: 10 }, headerShown: false }}>
            <Tabs.Screen name="index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: ({ focused }) => <Picture image={focused ? require("../../assets/images/png/bottomTab/homea.png") : require("../../assets/images/png/bottomTab/home.png")} size={40} tintColor={focused ? colors.active : colors.text} /> }} />
            <Tabs.Screen name="search/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: ({ focused }) => <Picture image={focused ? require("../../assets/images/png/bottomTab/searcha.png") : require("../../assets/images/png/bottomTab/search.png")} size={40} tintColor={focused ? colors.active : colors.text} /> }} />
            <Tabs.Screen name="agros/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: ({ focused }) => <Picture image={focused ? require("../../assets/images/png/bottomTab/lista.png") : require("../../assets/images/png/bottomTab/list.png")} size={35} tintColor={focused ? colors.active : colors.text} /> }} />
            <Tabs.Screen name="report/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: ({ focused }) => <Picture image={focused ? require("../../assets/images/png/bottomTab/alerta.png") : require("../../assets/images/png/bottomTab/alert.png")} size={35} tintColor={focused ? colors.active : colors.text} /> }} />
            <Tabs.Screen name="settings/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: ({ focused }) => <Picture image={focused ? require("../../assets/images/png/bottomTab/settinga.png") : require("../../assets/images/png/bottomTab/setting.png")} size={35} tintColor={focused ? colors.active : colors.text} /> }} />

            {/* <Tabs.Screen name="index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: () => <Octicons name="home" size={30} color="white" /> }} />
            <Tabs.Screen name="search/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: () => <Feather name="search" size={30} color="white" /> }} />
            <Tabs.Screen name="agros/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: () => <BsLightbulb /> }} />
            <Tabs.Screen name="report/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: () => <Entypo name="notification" size={30} color="white" /> }} />
            <Tabs.Screen name="settings/index" options={{ headerShown: false, tabBarShowLabel: false, tabBarIcon: () => <AntDesign name="setting" size={30} color="white" /> }} /> */}
        </Tabs>
    );
}
