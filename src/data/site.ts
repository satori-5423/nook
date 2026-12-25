export type BrandIconName = 'github' | 'telegram' | 'discord' | 'steam' | 'mail'

export interface SocialLink {
  icon: BrandIconName
  label: string
  href: string
}

export const site = {
  name: 'satori-5423',
  avatar: 'https://gravatar.com/avatar/5d3af8122477230baba50442968cfdfb?s=240',
  github: 'https://github.com/satori-5423',
  email: 'me@satori-5423.com',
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
      href: 'mailto:me@satori-5423.com',
    },
  ] satisfies SocialLink[],
}
