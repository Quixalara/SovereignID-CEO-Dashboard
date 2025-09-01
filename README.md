# SovereignID CEO Dashboard

Un dashboard d'administration complet pour surveiller et gérer la plateforme SovereignID.

## 🚀 Fonctionnalités

### 📊 Dashboard Principal
- **Statistiques en temps réel** : Utilisateurs actifs, nouvelles inscriptions, connexions
- **Monitoring système** : Statut de la base de données, API, uptime
- **Alertes actives** : Notifications importantes et erreurs critiques
- **Activité récente** : Logs des dernières actions des utilisateurs

### 👥 Gestion des Utilisateurs
- **Liste complète** : Tous les utilisateurs avec filtres et recherche
- **Statuts** : Actif, inactif, suspendu
- **Plans** : Gratuit vs Premium
- **Actions** : Voir, éditer, supprimer des utilisateurs

### 📈 Analytics
- **Métriques de performance** : Revenus, taux de conversion, appels API
- **Graphiques** : Visualisations des données importantes
- **Rapports** : Génération de rapports détaillés

### ⚠️ Monitoring des Erreurs
- **Logs d'erreurs** : Erreurs, avertissements, informations
- **Statistiques** : Taux d'erreur, nombre d'erreurs par jour
- **Sources** : Identification de la source des erreurs

### 💻 Terminal Intégré
- **Commandes prédéfinies** : Commandes utiles pour l'administration
- **Exécution en temps réel** : Interface terminal interactive
- **Historique** : Sauvegarde des commandes exécutées
- **Catégories** : Système, base de données, utilisateurs, monitoring

### ⚙️ Paramètres
- **Sécurité** : 2FA, timeout de session
- **Base de données** : Sauvegardes automatiques, pool de connexions
- **Notifications** : Alertes email et système
- **Système** : Mode maintenance, mises à jour

## 🔐 Authentification

**Identifiants de test :**
- **Username :** `ceo`
- **Password :** `sovereignid2024`

## 🛠️ Installation

1. **Installer les dépendances :**
```bash
npm install
```

2. **Lancer en mode développement :**
```bash
npm run dev
```

3. **Construire pour la production :**
```bash
npm run build
```

## 📋 Commandes Terminal Disponibles

### Système
- `system.status` - Vérifier le statut et la santé du système
- `system.restart` - Redémarrer les services système

### Utilisateurs
- `users.list` - Lister tous les utilisateurs enregistrés

### Base de Données
- `database.backup` - Créer une sauvegarde de la base de données

### Monitoring
- `errors.recent` - Afficher les logs d'erreurs récents
- `analytics.generate` - Générer un rapport d'analytics

## 🔗 Connexion à l'API SovereignID

Le dashboard est conçu pour se connecter à l'API SovereignID. Pour configurer la connexion :

1. Modifiez les URLs dans les hooks d'API
2. Configurez les variables d'environnement
3. Assurez-vous que l'API est accessible

## 🎨 Design

- **Thème sombre** moderne et professionnel
- **Animations fluides** avec Framer Motion
- **Interface responsive** pour tous les écrans
- **Icônes Lucide React** pour une cohérence visuelle

## 🚀 Déploiement

### Sur Render
1. Connectez le dépôt GitHub
2. Configurez les variables d'environnement
3. Déployez automatiquement

### Variables d'environnement requises
```env
VITE_API_URL=https://your-sovereignid-api.com
VITE_APP_NAME=SovereignID CEO Dashboard
```

## 📱 Responsive Design

Le dashboard s'adapte automatiquement à :
- **Desktop** : Interface complète avec sidebar
- **Tablet** : Layout adaptatif
- **Mobile** : Navigation optimisée

## 🔒 Sécurité

- **Authentification sécurisée** avec JWT
- **Session management** avec timeout automatique
- **Validation des permissions** pour chaque action
- **Logs d'audit** pour toutes les actions administratives

## 🆘 Support

Pour toute question ou problème :
1. Vérifiez les logs d'erreur dans la section Errors
2. Utilisez le terminal pour diagnostiquer les problèmes
3. Consultez la documentation de l'API SovereignID

## 📈 Roadmap

- [ ] Intégration avec l'API SovereignID réelle
- [ ] Graphiques interactifs avec Recharts
- [ ] Notifications push en temps réel
- [ ] Export de données avancé
- [ ] Gestion des rôles et permissions
- [ ] Audit trail complet
- [ ] Intégration avec des services de monitoring externes

---

**Développé pour SovereignID - Système d'identité souveraine**
