import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  BlogCategory,
  BlogPost,
  FaqCategory,
  HubRegion,
  ServiceMode,
} from '../../types/cargo';

export type LegalDocType = 'privacy' | 'terms' | null;

interface CargoUiState {
  videoOpen: boolean;
  quoteOpen: boolean;
  selectedPost: BlogPost | null;
  legalDoc: LegalDocType;
  activeHubId: string;
  serviceFilter: ServiceMode;
  hubRegionFilter: HubRegion;
  blogCategoryFilter: BlogCategory;
  faqCategoryFilter: FaqCategory;
}

const initialState: CargoUiState = {
  videoOpen: false,
  quoteOpen: false,
  selectedPost: null,
  legalDoc: null,
  activeHubId: 'london',
  serviceFilter: 'all',
  hubRegionFilter: 'All',
  blogCategoryFilter: 'All',
  faqCategoryFilter: 'All',
};

const cargoSlice = createSlice({
  name: 'cargo',
  initialState,
  reducers: {
    setVideoOpen: (state, action: PayloadAction<boolean>) => {
      state.videoOpen = action.payload;
    },
    setQuoteOpen: (state, action: PayloadAction<boolean>) => {
      state.quoteOpen = action.payload;
    },
    setSelectedPost: (state, action: PayloadAction<BlogPost | null>) => {
      state.selectedPost = action.payload;
    },
    setLegalDoc: (state, action: PayloadAction<LegalDocType>) => {
      state.legalDoc = action.payload;
    },
    setActiveHubId: (state, action: PayloadAction<string>) => {
      state.activeHubId = action.payload;
    },
    setServiceFilter: (state, action: PayloadAction<ServiceMode>) => {
      state.serviceFilter = action.payload;
    },
    setHubRegionFilter: (state, action: PayloadAction<HubRegion>) => {
      state.hubRegionFilter = action.payload;
    },
    setBlogCategoryFilter: (state, action: PayloadAction<BlogCategory>) => {
      state.blogCategoryFilter = action.payload;
    },
    setFaqCategoryFilter: (state, action: PayloadAction<FaqCategory>) => {
      state.faqCategoryFilter = action.payload;
    },
  },
});

export const {
  setVideoOpen,
  setQuoteOpen,
  setSelectedPost,
  setLegalDoc,
  setActiveHubId,
  setServiceFilter,
  setHubRegionFilter,
  setBlogCategoryFilter,
  setFaqCategoryFilter,
} = cargoSlice.actions;

export default cargoSlice.reducer;
