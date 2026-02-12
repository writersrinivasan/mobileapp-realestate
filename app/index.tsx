import { Redirect } from "expo-router";

export default function Index() {
    // Logic to check if user is logged in
    // For now, redirect to login
    return <Redirect href="/(auth)/login" />;
}
