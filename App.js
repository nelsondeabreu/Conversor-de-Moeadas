import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from './src/components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './App.styles';
import { KeyboardAvoidingView } from 'react-native';
import { colors } from './src/styles/colors';
import { currencies } from './src/constants/currencies'
import { Input } from './src/components/Input';
import { ResultCard } from './src/components/ResultCard/index';
import { exchangeRateApi } from './src/services/api';
import { useEffect, useState } from 'react';

export default function App() {
  const [amount, setAmount] = useState();
  const [fromCurrency, setFromCurrency] = useState('AOA');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const fetchExchangeRate = async () => {
    if (!amount) return;
    setLoading(true)
    const data = await exchangeRateApi(fromCurrency)
    setLoading(false)
    setResult(data[toCurrency] * amount)
  }
  const changeRate = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency)
  }
  return (
    <KeyboardAvoidingView
      style={{ backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scroolView}>
        <SafeAreaView style={{ flex: 1, padding: 25 }}>
          <StatusBar style="light" />
          <View style={styles.header}>
            <Text style={styles.title}>
              Conversor de Moedas
            </Text>
            <Text style={styles.subTitle}>
              Converta valores entre diferentes moedas
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>
              De:
            </Text>
            <View style={styles.currencyGrid}>
              {currencies.map(currencie => (
                < Button
                  key={currencie.code}
                  text={currencie.code}
                  variant='primary'
                  OnPress={()=>{setFromCurrency(currencie.code)}}
                  isSelected={fromCurrency === currencie.code}
                />
              ))}

            </View>
            <Input label={'Valor:'} value={amount} onChangeText={setAmount}/>
            <TouchableOpacity
              onPress={changeRate}
              style={styles.swapButton}
            >
              <Text style={styles.swapButtonText}>
                ⭡⭣
              </Text>
            </TouchableOpacity>
            <Text style={styles.label}>Para:</Text>
            <View style={styles.currencyGrid}>
              {currencies.map(currencie => (
                < Button
                key={currencie.code}
                text={currencie.code}
                variant='primary'
                OnPress={()=>{setToCurrency(currencie.code)}}
                isSelected={currencie.code === toCurrency}
              />
              ))}

            </View>
          </View>
          <TouchableOpacity
            disabled={!amount}
            onPress={fetchExchangeRate}
            style={[styles.convertButton, (!amount || loading) && styles.convertButtonDisabled]}
          >
            {!loading ? (<Text style={styles.swapButtonText}>
              Coverter
            </Text>) : (
              <ActivityIndicator color='white'/>
            )}
            
          </TouchableOpacity>
          {result && (<ResultCard result={result} />)}
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>

  );
}

