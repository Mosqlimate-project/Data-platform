from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("datastore", "0020_remove_historico_alerta_tweet"),
    ]

    operations = [
        migrations.CreateModel(
            name="Notificacao",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        db_column="id",
                        primary_key=True,
                        serialize=False,
                    ),
                ),
                (
                    "dt_notific",
                    models.DateField(
                        blank=True, db_column="dt_notific", null=True
                    ),
                ),
                (
                    "se_notif",
                    models.IntegerField(
                        blank=True, db_column="se_notif", null=True
                    ),
                ),
                (
                    "ano_notif",
                    models.IntegerField(
                        blank=True, db_column="ano_notif", null=True
                    ),
                ),
                (
                    "dt_sin_pri",
                    models.DateField(
                        blank=True, db_column="dt_sin_pri", null=True
                    ),
                ),
                (
                    "se_sin_pri",
                    models.IntegerField(
                        blank=True, db_column="se_sin_pri", null=True
                    ),
                ),
                (
                    "dt_digita",
                    models.DateField(
                        blank=True, db_column="dt_digita", null=True
                    ),
                ),
                (
                    "municipio_geocodigo",
                    models.IntegerField(
                        blank=True, db_column="municipio_geocodigo", null=True
                    ),
                ),
                (
                    "nu_notific",
                    models.IntegerField(
                        blank=True, db_column="nu_notific", null=True
                    ),
                ),
                (
                    "cid10_codigo",
                    models.CharField(
                        blank=True,
                        db_column="cid10_codigo",
                        max_length=5,
                        null=True,
                    ),
                ),
                (
                    "dt_nasc",
                    models.DateField(
                        blank=True, db_column="dt_nasc", null=True
                    ),
                ),
                (
                    "cs_sexo",
                    models.CharField(
                        blank=True,
                        db_column="cs_sexo",
                        max_length=1,
                        null=True,
                    ),
                ),
                (
                    "nu_idade_n",
                    models.IntegerField(
                        blank=True, db_column="nu_idade_n", null=True
                    ),
                ),
                (
                    "resul_pcr",
                    models.DecimalField(
                        blank=True,
                        db_column="resul_pcr",
                        decimal_places=0,
                        max_digits=10,
                        null=True,
                    ),
                ),
                (
                    "criterio",
                    models.DecimalField(
                        blank=True,
                        db_column="criterio",
                        decimal_places=0,
                        max_digits=10,
                        null=True,
                    ),
                ),
                (
                    "classi_fin",
                    models.DecimalField(
                        blank=True,
                        db_column="classi_fin",
                        decimal_places=0,
                        max_digits=10,
                        null=True,
                    ),
                ),
                (
                    "dt_chik_s1",
                    models.DateField(
                        blank=True, db_column="dt_chik_s1", null=True
                    ),
                ),
                (
                    "dt_chik_s2",
                    models.DateField(
                        blank=True, db_column="dt_chik_s2", null=True
                    ),
                ),
                (
                    "dt_prnt",
                    models.DateField(
                        blank=True, db_column="dt_prnt", null=True
                    ),
                ),
                (
                    "res_chiks1",
                    models.CharField(
                        blank=True,
                        db_column="res_chiks1",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "res_chiks2",
                    models.CharField(
                        blank=True,
                        db_column="res_chiks2",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "resul_prnt",
                    models.CharField(
                        blank=True,
                        db_column="resul_prnt",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "dt_soro",
                    models.DateField(
                        blank=True, db_column="dt_soro", null=True
                    ),
                ),
                (
                    "resul_soro",
                    models.CharField(
                        blank=True,
                        db_column="resul_soro",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "dt_ns1",
                    models.DateField(
                        blank=True, db_column="dt_ns1", null=True
                    ),
                ),
                (
                    "resul_ns1",
                    models.CharField(
                        blank=True,
                        db_column="resul_ns1",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "dt_viral",
                    models.DateField(
                        blank=True, db_column="dt_viral", null=True
                    ),
                ),
                (
                    "resul_vi_n",
                    models.CharField(
                        blank=True,
                        db_column="resul_vi_n",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "dt_pcr",
                    models.DateField(
                        blank=True, db_column="dt_pcr", null=True
                    ),
                ),
                (
                    "sorotipo",
                    models.CharField(
                        blank=True,
                        db_column="sorotipo",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "id_distrit",
                    models.BigIntegerField(
                        blank=True, db_column="id_distrit", null=True
                    ),
                ),
                (
                    "id_bairro",
                    models.BigIntegerField(
                        blank=True, db_column="id_bairro", null=True
                    ),
                ),
                (
                    "nm_bairro",
                    models.CharField(
                        blank=True,
                        db_column="nm_bairro",
                        max_length=255,
                        null=True,
                    ),
                ),
                (
                    "id_unidade",
                    models.BigIntegerField(
                        blank=True, db_column="id_unidade", null=True
                    ),
                ),
            ],
            options={
                "db_table": '"Notificacao"',
                "managed": False,
            },
        ),
    ]
