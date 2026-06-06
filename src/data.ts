/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // burgers
  {
    id: 'smook-signature',
    name: 'The Smook Signature',
    price: 14.50,
    description: 'Double smash patty, oak-smoked bacon, aged cheddar, and our secret Smook sauce.',
    category: 'burgers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBASWaoz0VpBOpn_h9qiSXu9ZU3KREEyvc5G22IYaYvU4RDBi1OF6nMf0T00ifWvOLfMiEFGRdRC1p4TwT29AcZIxwKq78uRKy3SjWfN0iB73kyNAbxteG-kUivx9U9ogJUZ_vjj-lswFD_mKcLVZwBh9a1G8V7wIyrC96TF8JQ_9w635dnbcnXjeXJ1oN1UI_i7vzZD2HL3hykzrMgREHenftUjchSTGI7sPLIQCfsPyA592VGzbWJJg1qnOXU0SzWiTdYJWOtRs0',
    badge: 'Best Seller',
    isSpicy: true
  },
  {
    id: 'volcano-burger',
    name: 'Volcano Burger',
    price: 16.00,
    description: 'Triple beef patty dripping with habanero cheese sauce and jalapeño crisps.',
    category: 'burgers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMfjQwmRCecjb6OZcw-COGuKM5zI_RqJT5tBLqQAof9nSIsHcAaIZ0FHtRhhuXGpkJifM62_AGN9XzKGHEVoneKIlsw7vS_UZV2bq144v3KJC79eSfSAnfXnn6MubH3Cy67t_jWfGHyEbo3TAA4DAH1Ww9dNpkc8LoJKGunqa5hqPVCXnlNmqzjoHtc04uX5RqHaEk7P7PzylYF-qhc7ZJ2_4KUhToiT48iCZdl-LPgSMwDo6QOgYK8JRK__uZivUCM6MmqXzuwI8',
    isHot: true
  },
  {
    id: 'og-classic',
    name: 'The OG Classic',
    price: 12.00,
    description: 'Single pasture-raised beef patty, simple, classic, and undeniably juicy.',
    category: 'burgers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuTe9J6GBuIzDyKFwf0WEYxykSC9qMQBVNBijeQ87gw4vh6s9Z7zLqP1mbKOpnBU-JwhsrsjFsjdnGyrCjKtj6zW-CQcm-tvo08Ef2kFSoKnFK-BrSQ0BAOMAz0Xf6N3GbrihpaLfRmLnmb7lNgEPOZ4miA4d0J6OhDs-1W6bPXPLEe9uP52-M7jcHTzXpqz_kuHEun8FW8yWXXpv7y38YXGaNLny6HmOAL-u73HoLy4VsPes9l7PAXRTCiMc8JjbSwCnZ84vLmFo',
    isChefChoice: true
  },
  {
    id: 'smook-classic',
    name: 'Smook Classic',
    price: 14.99,
    description: 'Double wagyu beef, house pickles, smoked provolone, caramelized onions.',
    category: 'burgers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb-hLmUKIf3GOiYeFwI9_hWHeY9xEWkpBN3FpGOUDkvWKtdAlyyXuXsOXAF5_nnVamoLy9mtarshVxLxBEP7D4Z8Uc-LKURFFPL-xMckHmtiQ4n5QUPkTOgAoOtvm2FCh9tPgOVEcM7O4zpSxw_KqYsiHYGFyvK82vcETiRwRwBnFmvtfGBTxJQx4MCUi2aual422PRSi0T45EqooDHogRLAvVMHX7-Bh5X4I_a4pQwjEWeZ7Gt8LHJaDn9Nz8xigwp96EX930QS4',
    badge: 'Signature'
  },
  // shawarma
  {
    id: 'smook-shawarma',
    name: 'Smook Shawarma',
    price: 11.50,
    description: 'Charcoal-grilled chicken, garlic toum, and pickles wrapped in toasted saj bread.',
    category: 'shawarma',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfEQuSNcJrzVKsEDY1M-ea0W6jAXW21UaJothC81AnQ4hTzpqRBdr-D1RLn55P5pYs10LHnEOglmsFTCkKktrkv3sn52basdr9clgCYqAOVOns78YTiGN_d1iRx_OcWtBml73gpKjneAJhxxYNxRpNDY4udDaM3hP2huUkBm5FfE58Q2gfxgev6mnNoV_JkAk9x4FQv5KMXxe3qOBwQPTRV2JvcAKilAd0T3R-Cls74U67OoRo-6kB43PHodCtN3UcJLBzRFfBPKM',
    tag: 'Authentic'
  },
  // rolls
  {
    id: 'bbq-blaze-roll',
    name: 'BBQ Blaze',
    price: 12.50,
    description: 'Spicy jalapeños, crispy onion rings, and honey-bourbon BBQ sauce over premium rolls.',
    category: 'rolls',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPWVB5On3AN9uczQlnAHlmvg3VNlBPSdFFfXyRJvtayJtSSoSjw7oDQBXvdGZTkWNtdliTxOE2mekWh2s7MI4eIb4D_Xf3-grp4f3ZpresIspbFqGoGLG1ejLY9BYbmcFJgsyCgWU1HKW24sk6_A6--9LE23YDSYK-6WsJew5B-d8HSwgaz7NzVgdinUo7NNMBTG7T_u_JGOAAVfj2EIfCD5dQw5frqS3A9ROALrjLJC4o5nN19e7VwOVkz6iygrjx07U3GKRPkPU',
    tag: 'Spicy'
  },
  {
    id: 'earthbound-green-roll',
    name: 'Earthbound Green',
    price: 13.00,
    description: 'Plant-based thick mushroom patty, avocado cream, and microgreens on a modern wrap.',
    category: 'rolls',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy_2Vue-BuGx2qp985C2mi4BhtVhq_Y8iKMnBsTzgcnZz51Pc6eL-L3Q7uKaRq4446MS8NdvJNQ65Y_PGpTbnEIAEMcWE9wYE64ZS32dh6mp-qiZJM_AlDKdES0X2-Ej-lStJYAxEo9i10K4cbteCrx50IJO6AFcMxGmQ4ebu22K8wPECTeYnaJd26UVHI7YsBsYjfnAxBHIK01zVAREbcz9jkl1Ep1RNfi0pWdq3HMKbbTH7vforv3RO3RlT0Ubo-rhhGSHTH55w',
    tag: 'Vegan Friendly'
  },
  // bbq
  {
    id: 'honey-bbq-ribs',
    name: 'Honey BBQ Ribs',
    price: 22.00,
    description: 'Fall-off-the-bone tender beef ribs glazed in our house-made honey hickory sauce.',
    category: 'bbq',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBub9gNriUrzpfCVxuMxRNod47rcW5gmZ7D1N4ognpRCZD47dkHXHv1ZQMjkvv_NReSk7lCe0BF5B2z_YRMZzx-BvY_5QiRBzojkhqpEtQfuxne13XEOD6yF4EYOWpyYjg4yZfzKQLTCZbNtQD9F7l74k7CFJNnsh_9nA27CBp5eG1RPLfwI6wzQ-QWAfIIyPx92ITRp1NF8coyR1hwY3yoRUNyujpshREPKLzlPN-YCJRGrmDrSZ3a3cYxbUHu78JXWfZOnIosY9o',
    tag: 'Featured'
  },
  // deals
  {
    id: 'late-night-box',
    name: 'The Late Night Box',
    price: 18.99,
    description: 'Any burger, large fries, and a drink. The ultimate urban feast for one.',
    category: 'deals',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBieBtykDTfGWwUEgamIiOQnb4-zmYyhbCbdkCCV7R8fSwcWH_hKB6NyKNHaLxF5jwZxzllA626ErF-Q18qy7Mfe22ELCZ-XnQEKu0QqCMoKAphcjUw7Q4i8u-DpZPFQu7YhS_9BkxreNs3QRAN4_CJJgR_Dk9xX7v5xs7ZHE5MO91iIurNVg1QXE4Y2pg5IpjalPPAsEA7x5_x0mMDN2zba1-4HHsxBPZm4b6UFqiX8JQGBvEYheVoXH0HVRsNKorkqYLEEhyQnII',
    badge: 'Special Deal',
    tag: 'Popular'
  }
];

export const SIDES_ADD_ONS: MenuItem[] = [
  {
    id: 'lava-lemonade',
    name: 'Lava Passion Lemonade',
    price: 4.50,
    description: 'Refreshing passion fruit lemonade with crushed ice, passion fruit pulp, and fresh mint.',
    category: 'deals', // fallback
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzSCUxiJvH6xZP7VIPW9XJWPxAf1nV3TOWYF6SQ2ZUa4Phf4A1eOegDe60__ttJR02N5UhZl9ds4RJkApjKqoMw7YtY0-ORqshDoiYeRZct_BqBO8t5KpZIeQFecWazHSedmo_KL4QXuXzuZysT5gBveHKuqw6R8t4XHLDey2o1SkQO4b60IkYiWFCNboOiBdUKoALx_iIzrGy3b-drEyZH2zfLLNRAm6TO8uVhC_vEDQZ6-e2GVAY1sa-7SNhAe7XKJJN5aczsr0'
  },
  {
    id: 'truffle-fries',
    name: 'Truffle Smoked Fries',
    price: 7.25,
    description: 'Crispy sweet potato fries seasoned with smoked paprika, sea salt, served with cold truffle mayo dip.',
    category: 'deals',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAp6EIJAoc9VhozZ3rBjSr4uDXozd-QdKZbg-1-ClJ6ea2ntvLL-uVnxa2lhelgeSN6I-Hgv6clkdMxhwKY9xdun2gW4Kj2Yanfpwg5Fm1aIwa88Yc4CMmHkfdsnP0vhmTzvuDdXNukJB5Fbrou8FuX5sIzITUuVEnlj20-MlTUDQY1YEV8iycbIIAZO1XXSbnu9gZrGZnrZZMRK5TNGsYHVRNTiytUklMkz-Ca_wrGUEUEqgkGXeffEgBage96s0rFYf1RUzdUieY'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Marcus Thorne',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlMZhXMEPeaDMbODu_1EVnQoWIFfKTv_ostq-weKgf1KFM1lgAo6Ue4q7k210vzA_zA01fxE8YQjF8y4K9KXy223E0PsZgLzP8SGxzNMda65D29SQvyuzq8Q2rzom5wUX6tIKw_0AjbJyEVSxXUhWSc-1fcsHXK_GzqUZNrjdN-VECmpudCVx2RsraQsa9cE9W2S5cSiUB05g3AxNwzG8D9BObW5LWi1PWc9FKLSpFYYjrWfPkVKcaAo3DBNjvwOqMvaSidyBj13Q',
    rating: 5,
    text: 'Finally a place that understands "medium rare". The BBQ Blaze burger is actually life-changing. Don\'t skip the truffle fries.',
    time: '2 hours ago',
    tags: ['Spicy', 'LateNight'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5N8sWQ2oXxL6LDpGJe1diH5iQaepVjtsagyYR6pbgpibKC0HUlLuRm-IRvC9hObaZzAOKHRPqoqI9rQet2h_jtSZkwwC7QsidO0XsOjFUOeoQxP4lJdQ5JHkKE9s7td90nf1lsRSsGu5LjhjDrMak5nMS7fMMvMTIPNW5hCe7E42bp2unPMRBkGwe4J1hSEMgSeZOX4YsT5xw93oO-p-_GAwzoCLOiMTDxJ8yN7V8RMu4CTlgp26CE393tMBd5JDl8X043ARVJrc'
  },
  {
    id: 'rev-2',
    name: 'Sarah J.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6dPFsRySsvPhcqlsCzfaNQb0aLq7v88YHIFa5wa6k2t6S27bVpgXdTl6oAaFQcWnAtctWOkpbmuiTSxvf_8cfNu3luY6KoV-nE9L0Ya4pimntis2LEH5VSS7DSZVoTSd4K-g_osYrAKmAPOQpdd_CoiV8vezYsoi_0Mpno3DUBY1aPqi8SYIplZxjU464Mnc55Ms4OSby1GzX8RebnwfRlsQY5IqiWCcVk9pvNSqfa5gXi5ERADoG07ehMJjJ1ubP5Cwy6DwIeY4',
    rating: 5,
    text: 'The ambiance is just as good as the food. Great spot for a late night bite. The secret sauce definitely has a legendary kick!',
    time: 'Yesterday',
    tags: ['SecretSauce', 'Vibe']
  },
  {
    id: 'rev-3',
    name: 'Elena R.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeQDomT_cY5OlyRP_Ku33_LLpMrmhqxYozTL9pgnjN_d7bMv_LbDsN8JmrGg96A-w0K2JyXYtQ5c01T3ufHP3wvJlq09Ji1Dzn0TRN4QSnB68lZLj0K8a6BJ15CgHzV_P2dVUDUQxQOfvcpMU756qt70Djcu3Ufk1UQ3WMjYVloi9rnb9qwbijJ_lvRTyUgCAvLcJbjAZJ_lX1bO5Vu-D0X9kcF5CK0RULe71goqhqIztNtrSFueJqNr_nVP46P1l5XeM0lqFo_a0',
    rating: 5,
    text: 'I\'ve tried burgers in 12 different countries and Smook is easily top 3. The brioche bun is pillowy and like a cloud.',
    time: '2 days ago',
    isVerified: true
  },
  {
    id: 'rev-4',
    name: 'David Chen',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR5OI18coXW10x6wqinuj0GoGKTBHeATs7URky7J25LFWnp2oXfz8XdiCiKAGJZLOLxkQSjXHOs_IfwZghPr2rZr3x-ynk_YxKI9TtJ5E7V6bJEqTid6mUbVgnsLOPr0CyzwOP66f9vOk5smERmaf68XocoYJjGHp3768uRv03-dAN7ik0NsRUFTpZnmQHul5iew6GbOfxzWYEoBksOj3d9kOceUnB5nRax7jNA8YSZRKFab6v4ed1vrcV-bdtohs7_OGIdLO27Og',
    rating: 4.8,
    text: 'Excellent service and even better food. The ordering system is incredibly slick and the presentation is perfect!',
    time: '3 days ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWjEOU2SPX-KZ-d1DWxe8AwPyukjDRsK3DxKULyWUtn3CB4Af0SjfHyfmhoSSD2Ml95Sok0Kd6kIox7lErlW2_FZ5DVqtqVfjkx-LQnvklH0PjwBJV9eYGvTcvqerikQAjPIDgP1amk841o9ja3Qf0emPRhj2ze8hhEF8gngYTYawapTVDKOcZ2PqFlg1oaxlhQX5LUbQkmiqMqODnjMi0jTLYbNbb-TwRG7KqhlUh6HDNCiogg4xXQK6O-l_JqLbvE6JTjJSblTw'
  }
];
