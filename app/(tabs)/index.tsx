import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import CurrencyConverter from "@/components/currencyConverter/currencyConverter";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { currencyService } from "@/services/currencyService";
import { Currency } from "@/types/Currency";
import { useEffect, useState } from "react";

export default function HomeScreen() {
  const [currencyList, setCurrencyList] = useState<Currency[]>([]);
  useEffect(() => {
    const getCurrencies = async () => {
      try {
        const response = await currencyService.getCurrencies();

        setCurrencyList(
          response.map((currency: any) => ({
            name:
              currency.name +
              " (" +
              currency.short_code +
              ") " +
              currency.symbol,
            code: currency.short_code,
          })),
        );
      } catch (error) {
        console.error("Error fetching currencies:", error);
      }
    };
    getCurrencies();
  }, []);
  return (
    <>
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
        headerImage={
          <Image
            source={require("@/assets/images/partial-react-logo.png")}
            style={styles.reactLogo}
          />
        }
      >
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Currency Converter</Text>
        </View>
        <CurrencyConverter currencyList={currencyList} />
      </ParallaxScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 32,
  },
});
