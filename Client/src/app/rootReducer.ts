import { combineReducers } from '@reduxjs/toolkit';
import { SliceNames } from '@/constants/redux-constant';
import authReducer from '@/features/auth/authSlice';
import testimonialReducer from '@/features/testimonial/testimonialSlice';

const rootReducer = combineReducers({
  [SliceNames.AUTH]: authReducer,
  [SliceNames.TESTIMONIAL]: testimonialReducer,
  // Add other reducers here as needed
});

export default rootReducer;
