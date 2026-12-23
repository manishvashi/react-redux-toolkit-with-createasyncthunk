import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: '',
  loanExists: false,
  convertingCurrency: false,
  convertingCurrencyFailed: false,
  error: '',
};

export const deposit = createAsyncThunk(
  'account/deposit',
  async ({ amount, currency }, ThunkAPI) => {
    console.log('currency ', ThunkAPI);
    if (currency === 'USD') return amount;
    await new Promise(r => {
      setTimeout(r, 3000);
    });
    try {
      // throw new Error('Deposit failed due to conversion error');
      const res = await fetch(
        `https://api.frankfurter.dev/v2/rate/${currency}/USD`
      );
      const data = await res.json();
      return data.rate * amount;
    } catch (error) {
      console.log('error ', error.message);
      return ThunkAPI.rejectWithValue({ error: error.message });
    }
  }
);

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    withdraw(state, action) {
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(amount, purpose) {
        return {
          payload: { amount, purpose },
        };
      },

      reducer(state, action) {
        state.loan = action.payload.amount;
        state.loanPurpose = action.payload.purpose;
        state.balance = state.balance + action.payload.amount;
        state.loanExists = true;
      },
    },
    payLoan(state) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = '';
      state.loanExists = false;
    },
  },
  extraReducers: builder => {
    builder.addCase(deposit.pending, state => {
      state.convertingCurrency = true;
      state.convertingCurrencyFailed = false;
      state.error = '';
    });
    builder.addCase(deposit.fulfilled, (state, action) => {
      state.balance += action.payload;
      state.convertingCurrency = false;
      state.error = '';
    });
    builder.addCase(deposit.rejected, (state, action) => {
      state.convertingCurrency = false;
      state.convertingCurrencyFailed = true;
      state.error = action.payload.error;
    });
  },
});

export const { withdraw, requestLoan, payLoan } = accountSlice.actions;

export default accountSlice.reducer;
