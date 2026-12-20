import WalletActivity from "../components/wallet/WalletActivity";

export default function EntriesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-2xl font-bold">My entries</h1>
      {/* Temporary home for the wallet history until E6-5 builds this screen */}
      <section aria-label="Wallet activity" className="flex flex-col gap-3">
        <h2 className="font-semibold text-muted">Wallet activity</h2>
        <WalletActivity />
      </section>
    </div>
  );
}
