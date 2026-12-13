export type BrandIconName = 'github' | 'telegram' | 'discord' | 'steam' | 'mail'

export interface SocialLink {
  icon: BrandIconName
  label: string
  href: string
}

export const site = {
  name: 'satori-5423',
  avatar: 'https://github.com/satori-5423.png?size=240',
  github: 'https://github.com/satori-5423',
  email: 'suxue2746841150@gmail.com',
  socials: [
    {
      icon: 'telegram',
      label: 'Telegram',
      href: 'https://t.me/satori_2768',
    },
    {
      icon: 'discord',
      label: 'Discord',
      href: 'https://discordapp.com/users/1031115461238202391',
    },
    {
      icon: 'steam',
      label: 'Steam',
      href: 'https://steamcommunity.com/id/2746841150',
    },
    {
      icon: 'mail',
      label: 'Email',
      href: 'mailto:suxue2746841150@gmail.com',
    },
  ] satisfies SocialLink[],
}
