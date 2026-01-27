import React from "react";
import Image from "next/image";
import { Bitcoin, Link, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import DataTable from "@/components/DataTable";
const columns: DataTableColumn<TrendingCoin>[] = [
  {
    header: "price",
    cellClassName: "price-cell",
    cell: (coin) => coin.item.data.price,
  },
  {
    header: "Name",
    cellClassName: "name-cell",
    cell: (coin) => {
      const item = coin.item;

      return (
        <Link href={`/coins/${item.id}`}>
          <Image src={item.large} alt={item.name} width={36} height={36} />
          <p>{item.name}</p>
        </Link>
      );
    },
  },
  {
    header: "24h Change",
    cellClassName: "name-cell",
    cell: (coin) => {
      const item = coin.item;
      const isTrendingUp = item.data.price_change_percentage_24h.usd > 0;
      return (
        <div
          className={cn(
            "price-change",
            isTrendingUp ? "text-green-500" : "text-red-500",
          )}
        >
          <p>
            {isTrendingUp ? (
              <TrendingUp width={16} height={16} />
            ) : (
              <TrendingDown width={16} height={16} />
            )}
            {Math.abs(item.data.price_change_percentage_24h.usd).toFixed(2)}%
          </p>
        </div>
      );
    },
  },
];

const dummyTrendingCoins: TrendingCoin[] = [
  {
    item: {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      market_cap_rank: 1,
      thumb: "/logo.svg",
      large: "/logo.svg",
      data: {
        price: 89113.0,
        price_change_percentage_24h: {
          usd: 2.5,
        },
      },
    },
  },

  {
    item: {
      id: "etherum",
      name: "Etherum",
      symbol: "ETH",
      market_cap_rank: 2,
      thumb: "/logo.svg",
      large: "/logo.svg",
      data: {
        price: 2500.0,
        price_change_percentage_24h: {
          usd: -1.2,
        },
      },
    },
  },
];

const Page = () => {
  return (
    <main className="main-container">
      <section className="home-grid">
        <div id="coin-overview">
          <div className="header">
            <Image
              src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
              alt="Bitcoin"
              width={56}
              height={56}
            />
            <div className="info">
              <p>BitCoin / BTC</p>
              <h1>$89,113.00</h1>
            </div>
          </div>
        </div>
        <p>Trending Coins</p>
        <DataTable
          data={dummyTrendingCoins}
          columns={columns}
          rowKey={(coin) => coin.item.id}
          tableClassName="trending-coins-table"
        />
      </section>
      <section className="w-full mt-7 space-y-4">
        <p>Categories</p>
      </section>
    </main>
  );
};

export default Page;
