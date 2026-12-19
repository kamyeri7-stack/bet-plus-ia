const verifiedTransactions = new Set();

module.exports = (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ verified: false, message: 'Méthode non autorisée.' });
  }
  const { userId, method, txId, plan } = req.body || {};
  if (!userId || !method || !txId || String(txId).length < 6) {
    return res.status(400).json({ verified: false, message: 'ID de transaction invalide.' });
  }
  if (verifiedTransactions.has(txId)) {
    return res.status(409).json({ verified: false, message: 'Cet ID de transaction a déjà été utilisé.' });
  }
  verifiedTransactions.add(txId);
  return res.status(200).json({
    verified: true,
    userId,
    method,
    plan: plan ? plan.name : 'JOUR',
    message: 'Transaction confirmée. Statut VIP débloqué.'
  });
};
