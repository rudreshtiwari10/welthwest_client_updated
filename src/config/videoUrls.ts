import { cloudinaryVideoUrl, cloudinaryUrl } from '../utils/cloudinary';

// WELTHAI_CHAT has no demo video -- never recorded, not sourced now (see
// FeatureVideo usage on the homepage: a missing src just leaves the poster
// showing, no video element is rendered).
export const VIDEO_URLS = {
  AI_ANALYSIS: cloudinaryVideoUrl('frontend/ai-analysis-demo'),
  BACKTESTING: cloudinaryVideoUrl('frontend/backtesting-demo'),
};

export const POSTER_URLS = {
  AI_ANALYSIS: cloudinaryUrl('frontend/ai-analysis-poster'),
  WELTHAI_CHAT: cloudinaryUrl('frontend/welthai-chat-poster'),
  BACKTESTING: cloudinaryUrl('frontend/backtesting-poster'),
};


