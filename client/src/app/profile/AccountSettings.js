import React from 'react';
import Link from 'next/link';
import {
  ShoppingBagIcon,
  GlobeAltIcon,
  UserIcon,
  LockClosedIcon,
  TrashIcon,
  ArrowLeftOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from 'src/providers/AuthProvider';
import { useRouter } from 'next/navigation';

function AccountSettings({ options }) {
  const { logout } = useAuth();
  const router = useRouter();

  const getIcon = (label) => {
    switch (label) {
      case 'Mis pedidos':
        return <ShoppingBagIcon className="w-6 h-6 mr-2" />;
      case 'Preferencia de idioma':
        return <GlobeAltIcon className="w-6 h-6 mr-2" />;
      case 'Datos personales':
        return <UserIcon className="w-6 h-6 mr-2" />;
      case 'Cambiar contraseña':
        return <LockClosedIcon className="w-6 h-6 mr-2" />;
      case 'Eliminar cuenta':
        return <TrashIcon className="w-6 h-6 mr-2" />;
      case 'Cerrar sesión':
        return <ArrowLeftOnRectangleIcon className="w-6 h-6 mr-2" />;
      default:
        return null;
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/?loggedOut=true'); // Add query parameter
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-primary-background dark:text-white mb-4">Cuenta</h2>
      <ul className="space-y-2">
        {options.map((option) => (
          <li key={option.label}>
            {option.label === 'Cerrar sesión' ? (
              <button
                onClick={handleLogout}
                className="flex items-center p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {getIcon(option.label)}
                <span className="text-body dark:text-gray-300">{option.label}</span>
              </button>
            ) : (
              <Link href={option.href} className="flex items-center p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                {getIcon(option.label)}
                <span className="text-body dark:text-gray-300">{option.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AccountSettings;