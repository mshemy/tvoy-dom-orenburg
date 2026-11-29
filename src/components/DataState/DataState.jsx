import React from 'react';
import { Loader2, AlertTriangle, RotateCcw } from 'lucide-react';
import './DataState.css';

/**
 * Универсальная обёртка для состояний загрузки данных:
 * loading → спиннер, error → сообщение с кнопкой повтора, иначе — содержимое.
 */
const DataState = ({ isLoading, error, onRetry, label = 'Загрузка данных...', children }) => {
  if (isLoading) {
    return (
      <div className="data-state container" role="status">
        <Loader2 size={34} className="data-state-spinner" />
        <p>{label}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="data-state data-state-error container" role="alert">
        <AlertTriangle size={38} />
        <h3>Не удалось загрузить данные</h3>
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
            <RotateCcw size={15} /> Повторить попытку
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
};

export default DataState;
