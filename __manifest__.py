{
    'name': 'Control de Reembolsos POS',
    'version': '18.0.1.0.0',
    'summary': 'POS | Autorización para reembolsos.',
    'description': """Este módulo restringe los reembolsos en POS, permitiendo acceso solo a miembros autorizados del grupo.""",
    'category': 'Point of Sale',
    'author': 'renace.tech',
    'maintainer': 'renace.tech',
    'website': 'https://renace.tech',
    'license': 'LGPL-3',
    'depends': ['point_of_sale'],
    "data": [
        'security/group_refund.xml',
        'views/pos_config_view.xml',
    ],
    'demo': [],
    'application': False,
    'assets': {
        'point_of_sale._assets_pos': [
            'pos_refund_access/static/src/js/pos_control_button.js',
        ],
    },
    'images': ['static/description/banner.png'],
    'installable': True,
    'auto_install': False,
}
