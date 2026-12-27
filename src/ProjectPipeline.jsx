const auditStages = [
  [
    'Ingest Tally exports',
    'Parse the ledger and voucher data into a versioned snapshot.',
  ],
  [
    'Build the trial balance',
    'Tie out opening balances and map ledgers to financial statement groups and tax tags.',
  ],
  [
    'Run audit checks',
    'Screen transactions and journal entries, then reconcile GST and TDS data.',
  ],
  [
    'Review findings',
    'Trace flags back to supporting records and record the accountant’s conclusions.',
  ],
  [
    'Prepare audit outputs',
    'Balance sheets · Forms 3CD and 3CB · Draft audit report',
  ],
];

function AuditPipeline() {
  return (
    <ol className="pipeline-stages">
      {auditStages.map(([title, description]) => (
        <li className="pipeline-node" key={title}>
          <strong>{title}</strong>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

function BridgePipeline() {
  return (
    <div className="model-pipeline">
      <div className="pipeline-node">
        <strong>Accelerometer time series</strong>
      </div>
      <div className="model-branches">
        <div className="pipeline-node">
          <strong>Time domain</strong>
          <p>
            <b>Causal CNN</b> learns temporal vibration patterns using current
            and earlier samples.
          </p>
        </div>
        <div className="pipeline-node">
          <strong>Frequency domain</strong>
          <p>
            <b>FSE-LSTM</b> extracts spectral features and models how they
            change over time.
          </p>
        </div>
      </div>
      <div className="pipeline-node">
        <strong>Combine branch features</strong>
        <p>
          Use temporal and spectral evidence together to classify anomalous
          vibration patterns.
        </p>
      </div>
      <div className="pipeline-node">
        <strong>Anomaly detection</strong>
      </div>
    </div>
  );
}

export default function ProjectPipeline({ id, className }) {
  return (
    <figure className={`project-pipeline pipeline-${id} ${className}`}>
      <figcaption>
        {id === 'arthai' ? 'Audit pipeline' : 'Model architecture'}
      </figcaption>
      {id === 'arthai' ? <AuditPipeline /> : <BridgePipeline />}
    </figure>
  );
}
