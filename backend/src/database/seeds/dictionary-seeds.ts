import { DataSource } from 'typeorm';
import { Dialyzer } from '../entities/dialyzer.entity';
import { Concentrator } from '../entities/concentrator.entity';
import { Needle } from '../entities/needle.entity';
import { NeedleType } from '../entities/needle-type.entity';
import { Catheter } from '../entities/catheter.entity';
import { CatheterType } from '../entities/catheter-type.entity';
import { Drug } from '../entities/drug.entity';
import { DoseUnit } from '../entities/dose-unit.entity';
import { IntakeRoute } from '../entities/intake-route.entity';
import { Frequency } from '../entities/frequency.entity';

export async function seedDictionaries(dataSource: DataSource) {
  console.log('Seeding dictionaries...');

  const dialyzerRepo = dataSource.getRepository(Dialyzer);
  const dialyzers = await dialyzerRepo.save([
    { name: 'Диализатор FX80', description: 'Стандартный диализатор' },
    { name: 'Диализатор FX100', description: 'Высокопоточный диализатор' },
    { name: 'Диализатор Polyflux', description: 'Полимерный диализатор' },
  ]);
  console.log(`Created ${dialyzers.length} dialyzers`);

  const concentratorRepo = dataSource.getRepository(Concentrator);
  const concentrators = await concentratorRepo.save([
    { name: 'Концентрат A', description: 'Базовый раствор A' },
    { name: 'Концентрат B', description: 'Базовый раствор B' },
    { name: 'Концентрат Спец.', description: 'Специальный концентрат' },
  ]);
  console.log(`Created ${concentrators.length} concentrators`);

  const needleTypeRepo = dataSource.getRepository(NeedleType);
  const needleTypes = await needleTypeRepo.save([
    { name: '15G', description: 'Тонкая игла' },
    { name: '16G', description: 'Стандартная игла' },
    { name: '17G', description: 'Толстая игла' },
  ]);
  console.log(`Created ${needleTypes.length} needle types`);

  const needleRepo = dataSource.getRepository(Needle);
  const needles = await needleRepo.save([
    {
      name: 'Венозная игла №1',
      category: 'venous',
      typeId: needleTypes[0].id,
    },
    {
      name: 'Венозная игла №2',
      category: 'venous',
      typeId: needleTypes[1].id,
    },
    {
      name: 'Артериальная игла №1',
      category: 'arterial',
      typeId: needleTypes[1].id,
    },
    {
      name: 'Артериальная игла №2',
      category: 'arterial',
      typeId: needleTypes[2].id,
    },
  ]);
  console.log(`Created ${needles.length} needles`);

  const catheterTypeRepo = dataSource.getRepository(CatheterType);
  const catheterTypes = await catheterTypeRepo.save([
    { name: 'Временный', description: 'Временный катетер' },
    { name: 'Постоянный', description: 'Постоянный катетер' },
    { name: 'Туннельный', description: 'Туннельный катетер' },
  ]);
  console.log(`Created ${catheterTypes.length} catheter types`);

  const catheterRepo = dataSource.getRepository(Catheter);
  const catheters = await catheterRepo.save([
    { name: 'Катетер Махурко', typeId: catheterTypes[0].id },
    { name: 'Катетер Нюдцая', typeId: catheterTypes[1].id },
    { name: 'Катетер Икмолов', typeId: catheterTypes[2].id },
    { name: 'Катетер Баксид', typeId: catheterTypes[1].id },
  ]);
  console.log(`Created ${catheters.length} catheters`);

  const drugRepo = dataSource.getRepository(Drug);
  const drugs = await drugRepo.save([
    { name: 'Эритропоэтин', description: 'Стимулятор эритропоэза' },
    { name: 'Гепарин', description: 'Антикоагулянт' },
    { name: 'Железа сульфат', description: 'Препарат железа' },
    { name: 'Фолиевая кислота', description: 'Витамин B9' },
    { name: 'Кальция карбонат', description: 'Фосфат-биндер' },
  ]);
  console.log(`Created ${drugs.length} drugs`);

  const doseUnitRepo = dataSource.getRepository(DoseUnit);
  const doseUnits = await doseUnitRepo.save([
    { name: 'мг', description: 'Миллиграмм' },
    { name: 'мл', description: 'Миллилитр' },
    { name: 'мг/кг', description: 'Миллиграмм на килограмм' },
    { name: 'ЕД', description: 'Единицы' },
    { name: 'таб', description: 'Таблетка' },
  ]);
  console.log(`Created ${doseUnits.length} dose units`);

  const intakeRouteRepo = dataSource.getRepository(IntakeRoute);
  const intakeRoutes = await intakeRouteRepo.save([
    { name: 'Перорально', description: 'Через рот' },
    { name: 'Подкожно', description: 'Подкожная инъекция' },
    { name: 'Внутривенно', description: 'Внутривенная инъекция' },
    { name: 'Внутримышечно', description: 'Внутримышечная инъекция' },
  ]);
  console.log(`Created ${intakeRoutes.length} intake routes`);

  const frequencyRepo = dataSource.getRepository(Frequency);
  const frequencies = await frequencyRepo.save([
    { name: '1 раз в день', description: 'Один раз в сутки' },
    { name: '2 раза в день', description: 'Два раза в сутки' },
    { name: '3 раза в день', description: 'Три раза в сутки' },
    { name: 'По необходимости', description: 'По мере необходимости' },
  ]);
  console.log(`Created ${frequencies.length} frequencies`);

  console.log('Dictionary seeding completed');
}
