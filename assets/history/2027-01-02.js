/*
 * 牌价快照。由 scripts/fetch-rates.mjs 生成。
 * 银行牌价单位：人民币 / 1 外币。
 * 中间价单位：人民币 / 1 外币。
 */
window.FX_HISTORICAL_RATES = {
  "fetchedAt": "2027-01-02T11:39:56.152Z",
  "asOfLabel": "2027年1月2日 19:39",
  "sources": [
    {
      "name": "中国银行外汇牌价",
      "url": "https://www.boc.cn/sourcedb/whpj/"
    },
    {
      "name": "工商银行人民币即期外汇牌价",
      "url": "https://www.icbc.com.cn/column/1438058341489590354.html"
    },
    {
      "name": "招商银行外汇实时汇率",
      "url": "https://fx.cmbchina.com/hq/"
    },
    {
      "name": "交通银行外汇牌价",
      "url": "https://www.bankcomm.com/BankCommSite/shtml/jyjr/cn/7158/list.shtml?channelId=7158"
    },
    {
      "name": "快易理财网卡组织汇率",
      "url": "https://www.kylc.com/upcurrency.html"
    },
    {
      "name": "ExchangeRate-API 中间价",
      "url": "https://www.exchangerate-api.com/"
    },
    {
      "name": "中信银行外汇牌价",
      "url": "https://www.citicbank.com/common/financialnews/news/202408/t20240829_3716.html"
    },
    {
      "name": "中国农业银行结售汇牌价",
      "url": "https://ewealth.abchina.com/foreignexchange/listprice/"
    }
  ],
  "mid": {
    "USD": 6.67944667,
    "EUR": 7.06339396,
    "GBP": 8.47694694,
    "JPY": 0.04104404,
    "HKD": 0.85171331,
    "SGD": 5.12641745,
    "AUD": 4.32077428,
    "CAD": 4.62616001,
    "CHF": 7.65872712,
    "KRW": 0.005003,
    "THB": 0.19627343,
    "MYR": 1.60479899,
    "NZD": 3.55186793,
    "MOP": 0.82691031
  },
  "banks": {
    "boc": {
      "label": "中国银行",
      "short": "中行",
      "updated": "10:30",
      "rates": {
        "AUD": {
          "buy": 4.2996,
          "sell": 4.3338
        },
        "CAD": {
          "buy": 4.5917,
          "sell": 4.6277
        },
        "CHF": {
          "buy": 7.5902,
          "sell": 7.6489
        },
        "EUR": {
          "buy": 7.0016,
          "sell": 7.0529
        },
        "GBP": {
          "buy": 8.4152,
          "sell": 8.4777
        },
        "HKD": {
          "buy": 0.8484,
          "sell": 0.8518
        },
        "JPY": {
          "buy": 0.040733,
          "sell": 0.041047
        },
        "KRW": {
          "buy": 0.004967,
          "sell": 0.005072
        },
        "MOP": {
          "buy": 0.8236,
          "sell": 0.8274
        },
        "MYR": {
          "buy": 1.5894,
          "sell": 1.6038
        },
        "NZD": {
          "buy": 3.5343,
          "sell": 3.5609
        },
        "SGD": {
          "buy": 5.0924,
          "sell": 5.1307
        },
        "THB": {
          "buy": 0.1948,
          "sell": 0.1964
        },
        "USD": {
          "buy": 6.6543,
          "sell": 6.6823
        }
      }
    },
    "icbc": {
      "label": "中国工商银行",
      "short": "工行",
      "updated": "03:00",
      "rates": {
        "GBP": {
          "buy": 8.4119,
          "sell": 8.4871
        },
        "HKD": {
          "buy": 0.848,
          "sell": 0.8521
        },
        "USD": {
          "buy": 6.6503,
          "sell": 6.6836
        },
        "CHF": {
          "buy": 7.5911,
          "sell": 7.659
        },
        "SGD": {
          "buy": 5.09,
          "sell": 5.1355
        },
        "JPY": {
          "buy": 0.040738,
          "sell": 0.041102
        },
        "CAD": {
          "buy": 4.5899,
          "sell": 4.6309
        },
        "AUD": {
          "buy": 4.2981,
          "sell": 4.3366
        },
        "MYR": {
          "buy": 1.5879,
          "sell": 1.6021
        },
        "EUR": {
          "buy": 6.9986,
          "sell": 7.0611
        },
        "MOP": {
          "buy": 0.8227,
          "sell": 0.828
        },
        "THB": {
          "buy": 0.1947,
          "sell": 0.1964
        },
        "NZD": {
          "buy": 3.5317,
          "sell": 3.5633
        },
        "KRW": {
          "buy": 0.004965,
          "sell": 0.00506
        }
      }
    },
    "cmb": {
      "label": "招商银行",
      "short": "招行",
      "updated": "19:38",
      "rates": {
        "HKD": {
          "buy": 0.8483,
          "sell": 0.8517
        },
        "NZD": {
          "buy": 3.53092,
          "sell": 3.55928
        },
        "AUD": {
          "buy": 4.29913,
          "sell": 4.33367
        },
        "USD": {
          "buy": 6.6473,
          "sell": 6.68963
        },
        "EUR": {
          "buy": 6.99879,
          "sell": 7.05501
        },
        "CAD": {
          "buy": 4.59295,
          "sell": 4.62985
        },
        "GBP": {
          "buy": 8.41311,
          "sell": 8.48069
        },
        "JPY": {
          "buy": 0.0407464,
          "sell": 0.0410736
        },
        "SGD": {
          "buy": 5.09135,
          "sell": 5.13225
        },
        "CHF": {
          "buy": 7.5942,
          "sell": 7.6552
        }
      }
    },
    "bocom": {
      "label": "交通银行",
      "short": "交行",
      "updated": "",
      "rates": {
        "USD": {
          "buy": 6.6526,
          "sell": 6.6811
        },
        "EUR": {
          "buy": 7.0021,
          "sell": 7.0554
        },
        "GBP": {
          "buy": 8.421,
          "sell": 8.4851
        },
        "AUD": {
          "buy": 4.3017,
          "sell": 4.3344
        }
      }
    },
    "citic": {
      "label": "中信银行",
      "short": "中信",
      "updated": "2027年01月02日 03:00:02",
      "rates": {
        "USD": {
          "buy": 6.6523,
          "sell": 6.6863
        },
        "GBP": {
          "buy": 8.414299999999999,
          "sell": 8.488999999999999
        },
        "EUR": {
          "buy": 7.0004,
          "sell": 7.053
        },
        "JPY": {
          "buy": 0.040701999999999995,
          "sell": 0.041197
        },
        "HKD": {
          "buy": 0.84809,
          "sell": 0.85214
        },
        "CAD": {
          "buy": 4.586,
          "sell": 4.6312
        },
        "CHF": {
          "buy": 7.584700000000001,
          "sell": 7.649
        },
        "NZD": {
          "buy": 3.5244999999999997,
          "sell": 3.5643000000000002
        },
        "AUD": {
          "buy": 4.2959,
          "sell": 4.3393
        },
        "SGD": {
          "buy": 5.0842,
          "sell": 5.152
        },
        "KRW": {
          "buy": 0.004952,
          "sell": 0.005063
        },
        "THB": {
          "buy": 0.1931,
          "sell": 0.1975
        },
        "MOP": {
          "buy": 0.8219,
          "sell": 0.8287
        }
      }
    },
    "abc": {
      "label": "中国农业银行",
      "short": "农行",
      "updated": "2027-01-02 19:38:43",
      "rates": {
        "GBP": {
          "buy": 8.41932,
          "sell": 8.47846
        },
        "HKD": {
          "buy": 0.8480800000000001,
          "sell": 0.85148
        },
        "USD": {
          "buy": 6.65167,
          "sell": 6.67966
        },
        "CHF": {
          "buy": 7.58624,
          "sell": 7.64717
        },
        "SGD": {
          "buy": 5.09272,
          "sell": 5.1285
        },
        "JPY": {
          "buy": 0.04077,
          "sell": 0.04106
        },
        "CAD": {
          "buy": 4.58924,
          "sell": 4.62611
        },
        "AUD": {
          "buy": 4.30114,
          "sell": 4.33136
        },
        "EUR": {
          "buy": 7.00165,
          "sell": 7.0508299999999995
        },
        "MOP": {
          "buy": 0.82282,
          "sell": 0.82611
        },
        "THB": {
          "buy": 0.19462,
          "sell": 0.19618
        },
        "NZD": {
          "buy": 4.3625,
          "sell": 4.3888
        },
        "KRW": {
          "buy": 0.00483,
          "sell": 0.00519
        }
      }
    }
  },
  "networks": {
    "visa": {
      "label": "Visa",
      "cny": {
        "USD": 6.66672043,
        "EUR": 7.09005009,
        "GBP": 8.49606002,
        "JPY": 0.04114493,
        "HKD": 0.85072593,
        "SGD": 5.12863587,
        "AUD": 4.34069733,
        "CAD": 4.63191396,
        "CHF": 7.69739495,
        "KRW": 0.0050205,
        "THB": 0.19688473,
        "MYR": 1.60992846,
        "NZD": 3.586692,
        "MOP": 0.82628706
      },
      "usd": {
        "EUR": 1.06119894,
        "GBP": 1.27349873,
        "JPY": 0.00616522,
        "HKD": 0.12754276,
        "SGD": 0.76905253,
        "AUD": 0.65009935,
        "CAD": 0.6942509,
        "CHF": 1.1527366,
        "KRW": 0.00075504,
        "THB": 0.0295674,
        "MYR": 0.24026886,
        "NZD": 0.53589946,
        "MOP": 0.12391677
      },
      "pairDates": {
        "cny": {
          "USD": "2027-12-31",
          "EUR": "2027-12-31",
          "GBP": "2027-12-31",
          "JPY": "2027-12-31",
          "HKD": "2027-12-31",
          "SGD": "2027-12-31",
          "AUD": "2027-12-31",
          "CAD": "2027-12-31",
          "CHF": "2027-12-31",
          "KRW": "2027-12-31",
          "THB": "2027-12-31",
          "MYR": "2027-12-31",
          "NZD": "2027-12-31",
          "MOP": "2027-12-31"
        },
        "usd": {
          "EUR": "2027-01-02",
          "GBP": "2027-01-02",
          "JPY": "2027-01-02",
          "HKD": "2027-01-02",
          "SGD": "2027-01-02",
          "AUD": "2027-01-02",
          "CAD": "2027-01-02",
          "CHF": "2027-01-02",
          "KRW": "2027-01-02",
          "THB": "2027-01-02",
          "MYR": "2027-01-02",
          "NZD": "2027-01-02",
          "MOP": "2027-01-02"
        }
      },
      "updated": "2027-12-31",
      "sourceUrl": "https://www.kylc.com/huilv/i-visa/cny/usd.html"
    },
    "mastercard": {
      "label": "万事达",
      "cny": {
        "USD": 6.6686,
        "EUR": 7.0773825,
        "GBP": 8.4924571,
        "JPY": 0.0411185,
        "HKD": 0.8505325,
        "SGD": 5.1285088,
        "AUD": 4.3352565,
        "CAD": 4.6296862,
        "CHF": 7.6889196,
        "KRW": 0.0050291,
        "THB": 0.1970626,
        "MYR": 1.6037999,
        "NZD": 3.5737023,
        "MOP": 0.8257306
      },
      "usd": {
        "EUR": 1.0612996,
        "GBP": 1.2734992,
        "JPY": 0.006166,
        "HKD": 0.1275429,
        "SGD": 0.7690533,
        "AUD": 0.6501,
        "CAD": 0.6942516,
        "CHF": 1.1530036,
        "KRW": 0.0007541,
        "THB": 0.0295508,
        "MYR": 0.2405002,
        "NZD": 0.5358999,
        "MOP": 0.1238237
      },
      "pairDates": {
        "cny": {
          "USD": "2027-12-31",
          "EUR": "2027-12-31",
          "GBP": "2027-12-31",
          "JPY": "2027-12-31",
          "HKD": "2027-12-31",
          "SGD": "2027-12-31",
          "AUD": "2027-12-31",
          "CAD": "2027-12-31",
          "CHF": "2027-12-31",
          "KRW": "2027-12-31",
          "THB": "2027-12-31",
          "MYR": "2027-12-31",
          "NZD": "2027-12-31",
          "MOP": "2027-12-31"
        },
        "usd": {
          "EUR": "2027-01-02",
          "GBP": "2027-01-02",
          "JPY": "2027-01-02",
          "HKD": "2027-01-02",
          "SGD": "2027-01-02",
          "AUD": "2027-01-02",
          "CAD": "2027-01-02",
          "CHF": "2027-01-02",
          "KRW": "2027-01-02",
          "THB": "2027-01-02",
          "MYR": "2027-01-02",
          "NZD": "2027-01-02",
          "MOP": "2027-01-02"
        }
      },
      "updated": "2027-12-31",
      "sourceUrl": "https://www.kylc.com/huilv/i-mastercard/cny/usd.html"
    },
    "unionpay": {
      "label": "银联",
      "cny": {
        "USD": 6.6823,
        "EUR": 7.05289992,
        "GBP": 8.47770009,
        "JPY": 0.041047,
        "HKD": 0.8518,
        "SGD": 5.13069996,
        "AUD": 4.33380003,
        "CAD": 4.62769992,
        "CHF": 7.64890018,
        "KRW": 0.00503061,
        "THB": 0.19629702,
        "MYR": 1.60666971,
        "NZD": 3.5604339,
        "MOP": 0.8274
      },
      "pairDates": {
        "cny": {
          "USD": "2027-01-02",
          "EUR": "2027-01-02",
          "GBP": "2027-01-02",
          "JPY": "2027-01-02",
          "HKD": "2027-01-02",
          "SGD": "2027-01-02",
          "AUD": "2027-01-02",
          "CAD": "2027-01-02",
          "CHF": "2027-01-02",
          "KRW": "2027-01-02",
          "THB": "2027-01-02",
          "MYR": "2027-01-02",
          "NZD": "2027-01-02",
          "MOP": "2027-01-02"
        }
      },
      "updated": "2027-01-02",
      "sourceUrl": "https://www.kylc.com/upcurrency.html"
    }
  },
  "carriedNetworkRates": [
    "visa/cny/USD",
    "visa/cny/EUR",
    "visa/cny/GBP",
    "visa/cny/JPY",
    "visa/cny/HKD",
    "visa/cny/SGD",
    "visa/cny/AUD",
    "visa/cny/CAD",
    "visa/cny/CHF",
    "visa/cny/KRW",
    "visa/cny/THB",
    "visa/cny/MYR",
    "visa/cny/NZD",
    "visa/cny/MOP",
    "mastercard/cny/USD",
    "mastercard/cny/EUR",
    "mastercard/cny/GBP",
    "mastercard/cny/JPY",
    "mastercard/cny/HKD",
    "mastercard/cny/SGD",
    "mastercard/cny/AUD",
    "mastercard/cny/CAD",
    "mastercard/cny/CHF",
    "mastercard/cny/KRW",
    "mastercard/cny/THB",
    "mastercard/cny/MYR",
    "mastercard/cny/NZD",
    "mastercard/cny/MOP"
  ]
};
