import { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { jsonDatabaseService, SiteConfigData } from '../services/JSONDatabaseService';
import { SupabaseService } from '../services/SupabaseService';

// Define the site config interface - mantém compatibilidade com o frontend
interface SiteConfig {
  $id: string;
  site_name: string;
  paypal_client_id: string;
  paypal_me_username?: string; // For PayPal.me integration
  stripe_publishable_key: string;
  stripe_secret_key: string;
  telegram_username: string;
  video_list_title?: string;
  crypto?: string[];
  email_host?: string;
  email_port?: string;
  email_secure?: boolean;
  email_user?: string;
  email_pass?: string;
  email_from?: string;
  wasabi_config?: {
    accessKey: string;
    secretKey: string;
    region: string;
    bucket: string;
    endpoint: string;
  };
}

// Define the context interface
interface SiteConfigContextType {
  siteName: string;
  paypalClientId: string;
  paypalMeUsername: string; // For PayPal.me integration
  stripePublishableKey: string;
  stripeSecretKey: string;
  telegramUsername: string;
  videoListTitle: string;
  cryptoWallets: string[];
  emailHost: string;
  emailPort: string;
  emailSecure: boolean;
  emailUser: string;
  emailPass: string;
  emailFrom: string;
  wasabiConfig: {
    accessKey: string;
    secretKey: string;
    region: string;
    bucket: string;
    endpoint: string;
  };
  siteConfig: SiteConfig | null;
  loading: boolean;
  error: string | null;
  refreshConfig: () => Promise<void>;
  updateConfig: (updates: Partial<SiteConfigData>) => Promise<void>;
}

// Create the context with default values
const SiteConfigContext = createContext<SiteConfigContextType>({
  siteName: 'VideosPlus',
  paypalClientId: '',
  paypalMeUsername: '',
  stripePublishableKey: '',
  stripeSecretKey: '',
  telegramUsername: '',
  videoListTitle: 'Available Videos',
  cryptoWallets: [],
  emailHost: 'smtp.gmail.com',
  emailPort: '587',
  emailSecure: false,
  emailUser: '',
  emailPass: '',
  emailFrom: '',
  wasabiConfig: {
    accessKey: '',
    secretKey: '',
    region: '',
    bucket: '',
    endpoint: ''
  },
  siteConfig: null,
  loading: false,
  error: null,
  refreshConfig: async () => {},
  updateConfig: async () => {},
});

// Provider component
export const SiteConfigProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to convert SiteConfigData to SiteConfig (compatibilidade)
  const convertToSiteConfig = (data: SiteConfigData): SiteConfig => {
    return {
      $id: 'site-config', // ID fixo para compatibilidade
      site_name: data.siteName,
      paypal_client_id: data.paypalClientId,
      paypal_me_username: data.paypalMeUsername,
      stripe_publishable_key: data.stripePublishableKey,
      stripe_secret_key: data.stripeSecretKey,
      telegram_username: data.telegramUsername,
      video_list_title: data.videoListTitle,
      crypto: data.crypto,
      email_host: data.emailHost,
      email_port: data.emailPort,
      email_secure: data.emailSecure,
      email_user: data.emailUser,
      email_pass: data.emailPass,
      email_from: data.emailFrom,
      wasabi_config: data.wasabiConfig
    };
  };

  // Helper: map API/Supabase response to SiteConfigData (API may return snake_case or camelCase)
  const mapToConfigData = (raw: any): SiteConfigData => ({
    siteName: raw.site_name || 'VideosPlus',
    paypalClientId: String(raw?.paypal_client_id ?? raw?.paypalClientId ?? '').trim(),
    paypalMeUsername: (typeof raw.paypal_me_username === 'string' ? raw.paypal_me_username : '') || '',
    stripePublishableKey: String(raw?.stripe_publishable_key ?? raw?.stripePublishableKey ?? '').trim(),
    stripeSecretKey: (typeof raw.stripe_secret_key === 'string' ? raw.stripe_secret_key : '') || '',
    telegramUsername: raw.telegram_username || '',
    videoListTitle: raw.video_list_title || 'Available Videos',
    crypto: Array.isArray(raw.crypto) ? raw.crypto : [],
    emailHost: raw.email?.host || 'smtp.gmail.com',
    emailPort: raw.email?.port || '587',
    emailSecure: !!raw.email?.secure,
    emailUser: raw.email?.user || '',
    emailPass: raw.email?.pass || '',
    emailFrom: raw.email?.from || '',
    wasabiConfig: raw.wasabi_config || { accessKey: '', secretKey: '', region: '', bucket: '', endpoint: '' },
  });

  // Function to fetch site configuration
  const fetchSiteConfig = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let configData: SiteConfigData | null = null;
      const apiBase = import.meta.env.DEV ? '' : (import.meta.env.VITE_API_URL || window.location.origin);
      const apiUrl = apiBase ? `${apiBase}/api/site-config` : '/api/site-config';

      try {
        const resp = await fetch(apiUrl);
        if (resp.ok) {
          const apiConfig = await resp.json();
          configData = mapToConfigData(apiConfig);
        }
      } catch (_e) {}

      if (configData && SupabaseService.isConfigured()) {
        const missingPaypal = !(configData.paypalClientId && configData.paypalClientId.trim());
        const missingStripe = !(configData.stripePublishableKey && configData.stripePublishableKey.trim());
        if (missingPaypal || missingStripe) {
          try {
            const supa = await SupabaseService.getSiteConfig();
            if (supa) {
              const supaData = mapToConfigData(supa);
              if (missingPaypal && supaData.paypalClientId?.trim()) {
                configData = { ...configData, paypalClientId: supaData.paypalClientId.trim() };
              }
              if (missingStripe && supaData.stripePublishableKey?.trim()) {
                configData = { ...configData, stripePublishableKey: supaData.stripePublishableKey.trim() };
              }
            }
          } catch (_e) {}
        }
      }

      if (!configData && SupabaseService.isConfigured()) {
        try {
          const supa = await SupabaseService.getSiteConfig();
          if (supa) {
            configData = mapToConfigData(supa);
          }
        } catch (_e) {}
      }
      
      if (configData) {
        const siteConfig = convertToSiteConfig(configData);
        setConfig(siteConfig);
      } else {
        const defaultConfig: SiteConfig = {
          $id: 'site-config',
          site_name: 'VideosPlus',
          paypal_client_id: String(import.meta.env.VITE_PAYPAL_CLIENT_ID || '').trim(),
          paypal_me_username: '',
          stripe_publishable_key: String(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '').trim(),
          stripe_secret_key: '',
          telegram_username: '',
          video_list_title: 'Available Videos',
          crypto: [],
          email_host: 'smtp.gmail.com',
          email_port: '587',
          email_secure: false,
          email_user: '',
          email_pass: '',
          email_from: '',
          wasabi_config: {
            accessKey: '',
            secretKey: '',
            region: '',
            bucket: '',
            endpoint: ''
          }
        };
        setConfig(defaultConfig);
      }
    } catch (err) {
      console.error('Error fetching site config:', err);
      setError('Failed to load site configuration');
    } finally {
      setLoading(false);
    }
  };

  // Function to update site configuration
  const updateConfig = async (updates: Partial<SiteConfigData>) => {
    try {
      setLoading(true);
      setError(null);
      
      if (SupabaseService.isConfigured()) {
        const supaPayload: any = {
          site_name: updates.siteName,
          paypal_client_id: updates.paypalClientId,
          paypal_me_username: updates.paypalMeUsername,
          stripe_publishable_key: updates.stripePublishableKey,
          stripe_secret_key: updates.stripeSecretKey,
          telegram_username: updates.telegramUsername,
          video_list_title: updates.videoListTitle,
          crypto: updates.crypto,
          email: {
            host: updates.emailHost,
            port: updates.emailPort,
            secure: updates.emailSecure,
            user: updates.emailUser,
            pass: updates.emailPass,
            from: updates.emailFrom
          },
          wasabi_config: updates.wasabiConfig
        };
        await SupabaseService.updateSiteConfig(supaPayload);
        await fetchSiteConfig();
      } else {
      const currentConfig = await jsonDatabaseService.getSiteConfig();
        const updatedConfig: SiteConfigData = { ...currentConfig, ...updates };
      await jsonDatabaseService.updateSiteConfig(updatedConfig);
      const siteConfig = convertToSiteConfig(updatedConfig);
      setConfig(siteConfig);
      }
      
    } catch (err) {
      console.error('Error updating site config:', err);
      setError('Failed to update site configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSiteConfig();
  }, []);

  useEffect(() => {
    if (!loading && config) {
      console.log('[siteConfig]', config);
    }
  }, [loading, config]);

  // Context value
  const value = {
    siteName: config?.site_name || 'VideosPlus',
    paypalClientId: (config?.paypal_client_id || '').trim(),
    paypalMeUsername: config?.paypal_me_username || '',
    stripePublishableKey: (config?.stripe_publishable_key || '').trim(),
    stripeSecretKey: config?.stripe_secret_key || '',
    telegramUsername: config?.telegram_username || '',
    videoListTitle: config?.video_list_title || 'Available Videos',
    cryptoWallets: config?.crypto || [],
    emailHost: config?.email_host || 'smtp.gmail.com',
    emailPort: config?.email_port || '587',
    emailSecure: config?.email_secure || false,
    emailUser: config?.email_user || '',
    emailPass: config?.email_pass || '',
    emailFrom: config?.email_from || '',
    wasabiConfig: config?.wasabi_config || {
      accessKey: '',
      secretKey: '',
      region: '',
      bucket: '',
      endpoint: ''
    },
    siteConfig: config,
    loading,
    error,
    refreshConfig: fetchSiteConfig,
    updateConfig,
  };

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
};

// Custom hook for using the context
export const useSiteConfig = () => useContext(SiteConfigContext);

export default SiteConfigContext;