import React from 'react';
import { ENGINE_MATRIX, ENGINES, score, type Cell } from '../data/engineMatrix';

const TEXT: Record<Cell, string> = { yes: 'Works', no: 'Refused', wrong: 'Wrong result' };

/** The measured feature table used on the limitations and engine pages. */
export default function EngineMatrix(): JSX.Element {
  return (
    <table className="engine-matrix">
      <thead>
        <tr>
          <th scope="col">Feature</th>
          {ENGINES.map((e) => (
            <th scope="col" key={e}>
              {e}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ENGINE_MATRIX.map(([name, ...cells]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {cells.map((c, i) => (
              <td key={ENGINES[i]} data-cell={c}>
                {TEXT[c]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Passed</th>
          {ENGINES.map((e, i) => (
            <td key={e}>
              {score(i)} of {ENGINE_MATRIX.length}
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  );
}
