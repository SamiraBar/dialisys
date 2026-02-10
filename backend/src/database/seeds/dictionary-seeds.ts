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

type Named = { name: string };

async function upsertByName<T extends Named>(repo: any, item: Partial<T>): Promise<T> {
    const existing = await repo.findOne({ where: { name: item.name } });
    if (existing) {
        await repo.update(existing.id, item);
        return { ...existing, ...item } as T;
    }
    return repo.save(item);
}

async function upsertManyByName<T extends Named>(repo: any, items: Partial<T>[]): Promise<T[]> {
    const out: T[] = [];
    for (const item of items) out.push(await upsertByName<T>(repo, item));
    return out;
}

export async function seedDictionaries(dataSource: DataSource) {
    console.log('Seeding dictionaries...');

    const dialyzerRepo = dataSource.getRepository(Dialyzer);
    const dialyzers = await upsertManyByName<Frequency>(dialyzerRepo, [
        { name: 'Диализатор FX80', description: 'Стандартный диализатор' },
        { name: 'Диализатор FX100', description: 'Высокопоточный диализатор' },
        { name: 'Диализатор Polyflux', description: 'Полимерный диализатор' },
    ]);
    console.log(`Upserted ${dialyzers.length} dialyzers`);

    const concentratorRepo = dataSource.getRepository(Concentrator);
    const concentrators = await upsertManyByName<Frequency>(concentratorRepo, [
        { name: 'Концентрат A', description: 'Базовый раствор A' },
        { name: 'Концентрат B', description: 'Базовый раствор B' },
        { name: 'Концентрат Спец.', description: 'Специальный концентрат' },
    ]);
    console.log(`Upserted ${concentrators.length} concentrators`);

    const needleTypeRepo = dataSource.getRepository(NeedleType);
    const needleTypes = await upsertManyByName<Frequency>(needleTypeRepo, [
        { name: '15G', description: 'Тонкая игла' },
        { name: '16G', description: 'Стандартная игла' },
        { name: '17G', description: 'Толстая игла' },
    ]);
    console.log(`Upserted ${needleTypes.length} needle types`);

    const needleRepo = dataSource.getRepository(Needle);

    const needlesInput = [
        { name: 'Венозная игла №1', category: 'venous', typeId: needleTypes[0].id },
        { name: 'Венозная игла №2', category: 'venous', typeId: needleTypes[1].id },
        { name: 'Артериальная игла №1', category: 'arterial', typeId: needleTypes[1].id },
        { name: 'Артериальная игла №2', category: 'arterial', typeId: needleTypes[2].id },
    ];

    const needles: Needle[] = [];
    for (const item of needlesInput) {
        const existing = await needleRepo.findOne({ where: { name: item.name } });
        if (existing) {
            await needleRepo.update(existing.id, item);
            needles.push({ ...(existing as any), ...item } as Needle);
        } else {
            needles.push(await needleRepo.save(item));
        }
    }
    console.log(`Upserted ${needles.length} needles`);

    const catheterTypeRepo = dataSource.getRepository(CatheterType);
    const catheterTypes = await upsertManyByName<Frequency>(catheterTypeRepo, [
        { name: 'Временный', description: 'Временный катетер' },
        { name: 'Постоянный', description: 'Постоянный катетер' },
        { name: 'Туннельный', description: 'Туннельный катетер' },
    ]);
    console.log(`Upserted ${catheterTypes.length} catheter types`);

    const catheterRepo = dataSource.getRepository(Catheter);

    const cathetersInput = [
        { name: 'Катетер Махурко', typeId: catheterTypes[0].id },
        { name: 'Катетер Нюдцая', typeId: catheterTypes[1].id },
        { name: 'Катетер Икмолов', typeId: catheterTypes[2].id },
        { name: 'Катетер Баксид', typeId: catheterTypes[1].id },
    ];

    const catheters: Catheter[] = [];
    for (const item of cathetersInput) {
        const existing = await catheterRepo.findOne({ where: { name: item.name } });
        if (existing) {
            await catheterRepo.update(existing.id, item);
            catheters.push({ ...(existing as any), ...item } as Catheter);
        } else {
            catheters.push(await catheterRepo.save(item));
        }
    }
    console.log(`Upserted ${catheters.length} catheters`);

    const drugRepo = dataSource.getRepository(Drug);
    const drugs = await upsertManyByName<Frequency>(drugRepo, [
        { name: 'Эритропоэтин', description: 'Стимулятор эритропоэза' },
        { name: 'Гепарин', description: 'Антикоагулянт' },
        { name: 'Железа сульфат', description: 'Препарат железа' },
        { name: 'Фолиевая кислота', description: 'Витамин B9' },
        { name: 'Кальция карбонат', description: 'Фосфат-биндер' },
    ]);
    console.log(`Upserted ${drugs.length} drugs`);

    const doseUnitRepo = dataSource.getRepository(DoseUnit);
    const doseUnits = await upsertManyByName<Frequency>(doseUnitRepo, [
        { name: 'мг', description: 'Миллиграмм' },
        { name: 'мл', description: 'Миллилитр' },
        { name: 'мг/кг', description: 'Миллиграмм на килограмм' },
        { name: 'ЕД', description: 'Единицы' },
        { name: 'таб', description: 'Таблетка' },
    ]);
    console.log(`Upserted ${doseUnits.length} dose units`);

    const intakeRouteRepo = dataSource.getRepository(IntakeRoute);
    const intakeRoutes = await upsertManyByName<Frequency>(intakeRouteRepo, [
        { name: 'Перорально', description: 'Через рот' },
        { name: 'Подкожно', description: 'Подкожная инъекция' },
        { name: 'Внутривенно', description: 'Внутривенная инъекция' },
        { name: 'Внутримышечно', description: 'Внутримышечная инъекция' },
    ]);
    console.log(`Upserted ${intakeRoutes.length} intake routes`);

    const frequencyRepo = dataSource.getRepository(Frequency);
    const frequencies = await upsertManyByName<Frequency>(frequencyRepo, [
        { name: '1 раз в день', description: 'Один раз в сутки' },
        { name: '2 раза в день', description: 'Два раза в сутки' },
        { name: '3 раза в день', description: 'Три раза в сутки' },
        { name: 'По необходимости', description: 'По мере необходимости' },
    ]);
    console.log(`Upserted ${frequencies.length} frequencies`);

    console.log('Dictionary seeding completed');
}