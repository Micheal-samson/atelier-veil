export interface SocialLink {
  name: string;
  icon: string;
  url: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'instagram',
    icon: 'Instagram',
    url: 'https://www.instagram.com/atelierveil',
    label: 'Instagram',
  },
  {
    name: 'tiktok',
    icon: 'Music',
    url: 'https://www.tiktok.com/@itachisolos6',
    label: 'TikTok',
  },
  {
    name: 'pinterest',
    icon: 'Heart',
    url: 'https://www.pinterest.com/atelierveil',
    label: 'Pinterest',
  },
  {
    name: 'twitter',
    icon: 'Twitter',
    url: 'https://twitter.com/atelierveil',
    label: 'Twitter',
  },
  {
    name: 'linkedin',
    icon: 'Linkedin',
    url: 'https://www.linkedin.com/company/atelierveil',
    label: 'LinkedIn',
  },
  {
    name: 'facebook',
    icon: 'Facebook',
    url: 'https://www.facebook.com/atelierveil',
    label: 'Facebook',
  },
];

export const getSocialLink = (platform: string): SocialLink | undefined => {
  return socialLinks.find((link) => link.name.toLowerCase() === platform.toLowerCase());
};
