'use client';
import { Link } from '../lib/router.jsx';
import { useAccount } from '../lib/account.jsx';
import { useT } from '../lib/language.jsx';
import AskChart from '../components/AskChart.jsx';
import Icon from '../components/Icon.jsx';

/** Questions about your own chart, as a page of its own. */
export default function Ask() {
  const t = useT();
  const { self } = useAccount();
  return (
    <div className="narrow-page">
      <p><Link className="back" to="/today"><Icon name="back" size={18} />{t('Today\'s vibe')}</Link></p>
      <AskChart profileId={self.id} title={t('Ask your chart')} panel={false} />
    </div>
  );
}
