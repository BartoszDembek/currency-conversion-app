import { currencyService } from "@/services/currencyService";
import { Currency } from "@/types/Currency";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import DropdownSelect from "react-native-input-select";

export default function CurrencyConverter({
  currencyList,
}: {
  currencyList: Currency[];
}) {
  const [fromCurrency, setFromCurrency] = useState<string>("");
  const [toCurrency, setToCurrency] = useState<string>("");
  const [fromAmount, setFromAmount] = useState<number>();
  const [toAmount, setToAmount] = useState<number>();

  const convertCurrency = async (amount: number, from: string, to: string) => {
    if (!from || !to) {
      return;
    }
    try {
      const response: any[] = await currencyService.convert(from, to, amount);
      setToAmount(response[1]["value"].toFixed(2));
    } catch (error) {
      console.error("Error converting currency:", error);
    }
  };

  return (
    <View style={styles.converterContainer}>
      <View style={styles.inputRow}>
        <TextInput
          placeholder="from"
          style={styles.amountInput}
          keyboardType="numeric"
          onChangeText={(text) => {
            setFromAmount(Number(text));
            convertCurrency(Number(text), fromCurrency, toCurrency);
          }}
          value={fromAmount ? String(fromAmount) : ""}
        />
        <View style={styles.inputDivider} />
        <DropdownSelect
          placeholder="Currency..."
          options={[...currencyList]}
          optionLabel={"name"}
          optionValue={"code"}
          onValueChange={(itemValue: any) => {
            setFromCurrency(itemValue);
            convertCurrency(fromAmount || 0, itemValue, toCurrency);
          }}
          isSearchable
          primaryColor={"deepskyblue"}
          dropdownContainerStyle={styles.dropdownContainer}
          dropdownStyle={styles.dropdownInner}
          selectedItemsControls={{
            showRemoveIcon: true,
          }}
          dropdownIconStyle={{ display: "none" }}
        />
      </View>
      <View style={styles.inputRow}>
        <TextInput
          placeholder="to"
          style={styles.amountInput}
          keyboardType="numeric"
          value={toAmount ? String(toAmount) : ""}
          editable={false}
          selectTextOnFocus={false}
        />
        <View style={styles.inputDivider} />
        <DropdownSelect
          placeholder="Currency..."
          options={[...currencyList]}
          optionLabel={"name"}
          optionValue={"code"}
          onValueChange={(itemValue: any) => {
            setToCurrency(itemValue);
            convertCurrency(fromAmount || 0, fromCurrency, itemValue);
          }}
          isSearchable
          primaryColor={"deepskyblue"}
          dropdownContainerStyle={styles.dropdownContainer}
          dropdownStyle={styles.dropdownInner}
          selectedItemsControls={{
            showRemoveIcon: true,
          }}
          dropdownIconStyle={{ display: "none" }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  converterContainer: {
    gap: 16,
  },
  inputRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
  },
  amountInput: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  inputDivider: {
    width: 1,
    alignSelf: "stretch",
    backgroundColor: "#ccc",
  },
  dropdownContainer: {
    flex: 1,
    borderWidth: 0,
    marginBottom: 0,
  },
  dropdownInner: {
    borderWidth: 0,
    borderRadius: 0,
  },
});
