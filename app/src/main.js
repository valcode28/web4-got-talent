function copyWallet() {
    const wallet = document.getElementById("walletAddress");
    wallet.select();
    wallet.setSelectionRange(0, 99999);
    document.execCommand("copy");
    alert("Wallet address copied!");
}